import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { ProductService } from './services/product.service';
import { ProductController } from './controllers/product.controller';
import { ProductRepository } from './repositories/product.repository';
import { Order } from './entities/order.entity';
import { OrderService } from './services/order.service';
import { OrderController } from './controllers/order.controller';
import { OrderRepository } from './repositories/order.repository';
import { Category } from './entities/category.entity';
import { CategoryService } from './services/category.service';
import { CategoryController } from './controllers/category.controller';
import { CategoryRepository } from './repositories/category.repository';
import { Euser } from './entities/euser.entity';
import { EuserService } from './services/euser.service';
import { EuserController } from './controllers/euser.controller';
import { EuserRepository } from './repositories/euser.repository';
import { Address } from './entities/address.entity';
import { AddressService } from './services/address.service';
import { AddressController } from './controllers/address.controller';
import { AddressRepository } from './repositories/address.repository';
import { SubCategory } from './entities/sub-category.entity';
import { SubCategoryService } from './services/sub-category.service';
import { SubCategoryController } from './controllers/sub-category.controller';
import { SubCategoryRepository } from './repositories/sub-category.repository';
import { Cart } from './entities/cart.entity';
import { CartService } from './services/cart.service';
import { CartController } from './controllers/cart.controller';
import { CartRepository } from './repositories/cart.repository';
import { ProductVariant } from './entities/product-variant.entity';
import { ProductVariantService } from './services/product-variant.service';
import { ProductVariantController } from './controllers/product-variant.controller';
import { ProductVariantRepository } from './repositories/product-variant.repository';
import { ProductImage } from './entities/product-image.entity';
import { ProductImageService } from './services/product-image.service';
import { ProductImageController } from './controllers/product-image.controller';
import { ProductImageRepository } from './repositories/product-image.repository';
import { CartItem } from './entities/cart-item.entity';
import { CartItemService } from './services/cart-item.service';
import { CartItemController } from './controllers/cart-item.controller';
import { CartItemRepository } from './repositories/cart-item.repository';
import { Payment } from './entities/payment.entity';
import { PaymentService } from './services/payment.service';
import { PaymentController } from './controllers/payment.controller';
import { PaymentRepository } from './repositories/payment.repository';
import { Shipment } from './entities/shipment.entity';
import { ShipmentService } from './services/shipment.service';
import { ShipmentController } from './controllers/shipment.controller';
import { ShipmentRepository } from './repositories/shipment.repository';
import { OrderItem } from './entities/order-item.entity';
import { OrderItemService } from './services/order-item.service';
import { OrderItemController } from './controllers/order-item.controller';
import { OrderItemRepository } from './repositories/order-item.repository';
import { EcomAuthGuard } from './guards/ecom-auth.guard';
@Module({
    imports: [
      JwtModule.registerAsync({
        imports: [ConfigModule],
        useFactory: async (configService: ConfigService) => ({
          secret: configService.get<string>('IAM_JWT_SECRET') || configService.get<string>('JWT_SECRET') || 'ecom_secret_key',
          signOptions: { expiresIn: '7d' },
        }),
        inject: [ConfigService],
      }),
      TypeOrmModule.forFeature([Product]),
 TypeOrmModule.forFeature([Order]), TypeOrmModule.forFeature([Category]), TypeOrmModule.forFeature([Euser]), TypeOrmModule.forFeature([Address]), TypeOrmModule.forFeature([SubCategory]), TypeOrmModule.forFeature([Cart]), TypeOrmModule.forFeature([ProductVariant]), TypeOrmModule.forFeature([ProductImage]), TypeOrmModule.forFeature([CartItem]), TypeOrmModule.forFeature([Payment]), TypeOrmModule.forFeature([Shipment]), TypeOrmModule.forFeature([OrderItem])],
    controllers: [ProductController, OrderController, CategoryController, EuserController, AddressController, SubCategoryController, CartController, ProductVariantController, ProductImageController, CartItemController, PaymentController, ShipmentController, OrderItemController],
    providers: [ProductService, ProductRepository, OrderService, OrderRepository, CategoryService, CategoryRepository, EuserService, EuserRepository, AddressService, AddressRepository, SubCategoryService, SubCategoryRepository, CartService, CartRepository, ProductVariantService, ProductVariantRepository, ProductImageService, ProductImageRepository, CartItemService, CartItemRepository, PaymentService, PaymentRepository, ShipmentService, ShipmentRepository, OrderItemService, OrderItemRepository, EcomAuthGuard],
})
export class EcomModule { }
