import { CommonEntity } from '@solidxai/core';
import { Entity, Column, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Product } from 'src/ecom/entities/product.entity';
import { ProductVariant } from 'src/ecom/entities/product-variant.entity';
import { Order } from 'src/ecom/entities/order.entity'

@Entity('order_item')
export class OrderItem extends CommonEntity {
    @Index({ unique: true })
    @Column({ type: "varchar" })
    orderItemId: string;

    @Column({ type: "integer", nullable: true })
    quantity: number;

    @Column({ type: "decimal", nullable: true })
    price: number;

    @ManyToOne(() => Product, { onDelete: "CASCADE", nullable: true })
    @JoinColumn()
    productId: Product;

    @ManyToOne(() => ProductVariant, { onDelete: "CASCADE", nullable: true })
    @JoinColumn()
    productVariantId: ProductVariant;

    @ManyToOne(() => Order, order => order.orderItems, { onDelete: "CASCADE", nullable: true })
    @JoinColumn()
    orderId: Order;
}
