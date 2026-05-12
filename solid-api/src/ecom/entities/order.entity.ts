import { CommonEntity } from '@solidxai/core';
import { Entity, Column, Index, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { Euser } from 'src/ecom/entities/euser.entity';
import { Address } from 'src/ecom/entities/address.entity';
import { OrderItem } from 'src/ecom/entities/order-item.entity';

@Entity('order')
export class Order extends CommonEntity {
    @Index({ unique: true })
    @Column({ type: "varchar" })
    orderId: string;

    @Column({ type: "varchar", nullable: true })
    amount: string;

    @Column({ type: "text", nullable: true })
    address: string;

    @Column({ type: "varchar", nullable: true })
    orderNumber: string;

    @Column({ type: "decimal", nullable: true })
    subTotal: number;

    @Column({ type: "decimal", nullable: true })
    discount: number;

    @Column({ type: "decimal", nullable: true })
    totalAmount: number;

    @Column({ type: "decimal", nullable: true })
    tax: number;

    @Column({ type: "decimal", nullable: true })
    shippingCharge: number;

    @Column({ type: "varchar", nullable: true, default: "pending" })
    paymentStatus: string = "pending";

    @Column({ type: "varchar", nullable: true, default: "placed" })
    orderStatus: string = "placed";

    @ManyToOne(() => Euser, { onDelete: "CASCADE", nullable: true })
    @JoinColumn()
    userId: Euser;

    @ManyToOne(() => Address, { onDelete: "CASCADE", nullable: true })
    @JoinColumn()
    addressId: Address;

    @OneToMany(() => OrderItem, orderItem => orderItem.orderId, { cascade: true })
    orderItems: OrderItem[];
}