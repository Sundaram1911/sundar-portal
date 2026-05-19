import { CommonEntity } from '@solidxai/core';
import { Entity, Column, Index, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { Euser } from 'src/ecom/entities/euser.entity';
import { CartItem } from 'src/ecom/entities/cart-item.entity'

@Entity('cart')
export class Cart extends CommonEntity {
    @Index({ unique: true })
    @Column({ type: "varchar" })
    cartId: string;
    @ManyToOne(() => Euser, { onDelete: "CASCADE", nullable: true })
    @JoinColumn()
    userId: Euser;

@OneToMany(() => CartItem, cartItem => cartItem.cartId, { cascade: true })
cartItems: CartItem[];
}