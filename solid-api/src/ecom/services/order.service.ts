import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { ModuleRef } from "@nestjs/core";
import { EntityManager, In } from 'typeorm';
import { CRUDService } from '@solidxai/core';
import { Order } from '../entities/order.entity';
import { OrderRepository } from '../repositories/order.repository';
import { CreateOrderDto } from '../dtos/create-order.dto';
import { Product } from '../entities/product.entity';
import { ProductVariant } from '../entities/product-variant.entity';
import { OrderItem } from '../entities/order-item.entity';
import { Euser } from '../entities/euser.entity';
import { Address } from '../entities/address.entity';

@Injectable()
export class OrderService extends CRUDService<Order>{
  constructor(
    @InjectEntityManager("default")
    readonly entityManager: EntityManager,
    readonly repo: OrderRepository,
    readonly moduleRef: ModuleRef,
  ) {
    super(entityManager, repo, 'order', 'ecom', moduleRef);
  }

  async create(createDto: CreateOrderDto, files: any): Promise<Order> {
    return await this.entityManager.transaction(async (tm) => {
      // 1. Generate Order Number if not provided
      if (!createDto.orderNumber) {
        const date = new Date();
        const timestamp = date.getTime().toString().slice(-6);
        createDto.orderNumber = `ORD-${date.getFullYear()}-${timestamp}`;
      }

      // 2. Validate Items, deduct stock, and calculate total
      const validatedItems: Array<{
        quantity: number;
        price: number;
        productId: Product;
        productVariantId?: ProductVariant;
      }> = [];

      let calculatedTotal = 0;

      if (createDto.orderItems?.length > 0) {
        for (const item of createDto.orderItems) {
          const product = await tm.findOne(Product, { where: { id: item.productIdId } });
          if (!product) throw new BadRequestException(`Product ${item.productIdId} not found`);

          let itemPrice = Number(product.price);
          let variant: ProductVariant | null = null;

          if (item.productVariantIdId) {
            variant = await tm.findOne(ProductVariant, { where: { id: item.productVariantIdId } });
            if (!variant) throw new BadRequestException(`Variant ${item.productVariantIdId} not found`);
            itemPrice = Number(variant.price);
            if (variant.stock < item.quantity) {
              throw new BadRequestException(`Insufficient stock for variant ${variant.sku}`);
            }
            variant.stock -= item.quantity;
            await tm.save(ProductVariant, variant);
          } else {
            if (product.stock < item.quantity) {
              throw new BadRequestException(`Insufficient stock for product ${product.name}`);
            }
            product.stock -= item.quantity;
            await tm.save(Product, product);
          }

          calculatedTotal += itemPrice * item.quantity;
          validatedItems.push({
            quantity: item.quantity,
            price: itemPrice,
            productId: product,
            productVariantId: variant ?? undefined,
          });
        }
      }

      // 3. Save the Order entity directly (bypasses SolidXAI's OneToManyRelationFieldCrudManager
      //    which only handles existing IDs and silently drops inline nested objects).
      //    TypeORM subscribers still fire here, so computed fields (orderId UUID) are generated.
      const orderEntity = tm.create(Order, {
        amount: calculatedTotal.toString(),
        totalAmount: calculatedTotal,
        address: createDto.address,
        paymentStatus: createDto.paymentStatus ?? 'pending',
        orderStatus: createDto.orderStatus ?? 'placed',
        orderNumber: createDto.orderNumber,
        ...(createDto.userIdId ? { userId: { id: createDto.userIdId } as any } : {}),
        ...(createDto.addressIdId ? { addressId: { id: createDto.addressIdId } as any } : {}),
      });
      const savedOrder = await tm.save(Order, orderEntity);

      // 4. Save each OrderItem linked to the saved order
      for (const validItem of validatedItems) {
        const orderItemEntity = tm.create(OrderItem, {
          quantity: validItem.quantity,
          price: validItem.price,
          productId: validItem.productId,
          productVariantId: validItem.productVariantId,
          orderId: savedOrder,
        });
        await tm.save(OrderItem, orderItemEntity);
      }

      // 5. Update User Phone and Name if provided
      if (createDto.userIdId) {
        const user = await tm.findOne(Euser, { where: { id: createDto.userIdId }, relations: ['address'] });
        if (user) {
          let userChanged = false;
          if (createDto.phone && user.phone !== createDto.phone) {
            user.phone = createDto.phone;
            userChanged = true;
          }
          if (createDto.name && user.name !== createDto.name) {
            user.name = createDto.name;
            userChanged = true;
          }
          if (userChanged) {
            await tm.save(Euser, user);
          }

          // 6. Save address to user's address book if new
          if (createDto.address) {
            const addressExists = user.address?.some(a => a.addressLine1 === createDto.address);
            if (!addressExists) {
              const newAddress = tm.create(Address, {
                addressLine1: createDto.address,
                userId: user,
                fullName: createDto.name || user.name,
                phone: createDto.phone || user.phone,
              });
              await tm.save(Address, newAddress);
            }
          }
        }
      }

      return savedOrder;
    });
  }

  /**
   * Override find to work around SolidXAI core bug:
   * Multiple populate entries sharing the same parent (e.g. "orderItems.productId"
   * and "orderItems.productVariantId") cause a SQL error because the core calls
   * qb.addSelect("orderItems") — a raw string — when the join already exists.
   *
   * Fix: collapse all "orderItems.*" nested populates into a single "orderItems"
   * top-level populate, then manually load the nested relations after the base find.
   */
  async find(basicFilterDto: any, solidRequestContext: any = {}): Promise<any> {
    // Extract populate and populateMedia
    const rawPopulate: string[] = Array.isArray(basicFilterDto.populate)
      ? basicFilterDto.populate
      : basicFilterDto.populate ? [basicFilterDto.populate] : [];

    const rawPopulateMedia: string[] = Array.isArray(basicFilterDto.populateMedia)
      ? basicFilterDto.populateMedia
      : basicFilterDto.populateMedia ? [basicFilterDto.populateMedia] : [];

    // Detect nested orderItems populates
    const nestedOrderItemsPopulates = [
      ...rawPopulate.filter(p => p.startsWith('orderItems.')),
      ...rawPopulateMedia.filter(p => p.startsWith('orderItems.')).map(p => {
        // For media, we need the parent relation loaded. 
        // e.g. "orderItems.productId.productImages.productImages" -> we need "orderItems.productId.productImages"
        const parts = p.split('.');
        return parts.slice(0, -1).join('.');
      })
    ];
    const hasNestedOrderItems = nestedOrderItemsPopulates.length > 0;

    let modifiedDto = { ...basicFilterDto };
    if (hasNestedOrderItems) {
      // Collapse nested to just top-level "orderItems" in populate
      const otherPopulates = rawPopulate.filter(p => !p.startsWith('orderItems.'));
      modifiedDto.populate = [...new Set([...otherPopulates, 'orderItems'])];
      
      // Also remove nested orderItems from populateMedia to prevent core SQL errors
      const otherPopulateMedia = rawPopulateMedia.filter(p => !p.startsWith('orderItems.'));
      modifiedDto.populateMedia = otherPopulateMedia;
    }

    // Call base find with safe (non-nested) populate
    const result = await super.find(modifiedDto, solidRequestContext);

    // Manually load nested relations and populate media inside each orderItem
    if (hasNestedOrderItems && result?.records?.length > 0) {
      const loadProductId = nestedOrderItemsPopulates.some(p => p.includes('productId'));
      const loadVariantId = nestedOrderItemsPopulates.some(p => p.includes('productVariantId'));
      const loadProductImages = nestedOrderItemsPopulates.some(p => p.includes('productImages'));
      
      // Check for specific media population
      const populateProductImagesMedia = rawPopulateMedia.some(p => p === 'orderItems.productId.productImages.productImages');

      // Fetch metadata if media population is needed
      let productImageModel: any = null;
      let productImageMediaField: any = null;
      if (populateProductImagesMedia) {
        productImageModel = await this.modelMetadataService.findOneBySingularName('productImage', ['fields', 'fields.mediaStorageProvider']);
        productImageMediaField = productImageModel?.fields?.find((f: any) => f.name === 'productImages');
        if (productImageMediaField && productImageModel) {
          productImageMediaField.model = productImageModel;
        }
      }

      for (const order of result.records) {
        if (!order.orderItems || !Array.isArray(order.orderItems) || order.orderItems.length === 0) continue;

        const itemIds = order.orderItems
          .map((item: any) => (typeof item === 'object' ? item?.id : item))
          .filter(id => id !== undefined && id !== null);

        if (itemIds.length === 0) continue;

        // Build nested relations object
        const relationOptions: Record<string, any> = {};
        if (loadProductId) {
          relationOptions['productId'] = loadProductImages ? { productImages: true } : true;
        }
        if (loadVariantId) {
          relationOptions['productVariantId'] = true;
        }

        if (Object.keys(relationOptions).length > 0) {
          const fullItems = await this.entityManager.find(OrderItem, {
            where: { id: In(itemIds) },
            relations: relationOptions,
          });
          
          // Manually populate media if requested
          if (populateProductImagesMedia && productImageMediaField) {
            for (const item of fullItems) {
              if (item?.productId?.productImages?.length) {
                for (const imgEntity of item.productId.productImages) {
                  if (!imgEntity) continue;
                  const media = await this.getMediaWithFullUrl(imgEntity, productImageMediaField);
                  if (media && media.length > 0) {
                    // Attach media info. Mobile app expects relativeUri on the entity.
                    (imgEntity as any).relativeUri = media[0].relativeUri;
                    (imgEntity as any)._media = { productImages: media };
                  }
                }
              }
            }
          }

          // Preserve the original order
          order.orderItems = order.orderItems.map((item: any) => {
            const itemId = typeof item === 'object' ? item?.id : item;
            return fullItems.find(fi => fi.id === itemId) ?? item;
          });
        }
      }
    }

    return result;
  }
}