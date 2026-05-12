import { CommonEntity } from '@solidxai/core';
import { Entity, Column, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Product } from 'src/ecom/entities/product.entity';
import { Cart } from 'src/ecom/entities/cart.entity'

@Entity('cart_item')
export class CartItem extends CommonEntity {
    @Index({ unique: true })
    @Column({ type: "varchar" })
    cartItemId: string;
    @Column({ type: "integer", nullable: true })
    quantity: number;
    @ManyToOne(() => Product, { onDelete: "CASCADE", nullable: true })
    @JoinColumn()
    productId: Product;

@ManyToOne(() => Cart, { onDelete: "CASCADE", nullable: true })
@JoinColumn()
cartId: Cart;
}