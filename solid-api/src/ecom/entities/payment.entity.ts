import { CommonEntity } from '@solidxai/core';
import { Entity, Column, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Order } from 'src/ecom/entities/order.entity'

@Entity('payment')
export class Payment extends CommonEntity {
    @Column({ type: "varchar", nullable: true })
    paymentMethod: string;
    @Column({ type: "varchar", nullable: true })
    transactionId: string;
    @Column({ type: "decimal", nullable: true })
    amount: number;
    @Column({ type: "varchar", nullable: true })
    status: string;
    @Column({ type: "timestamp", nullable: true })
    paidAt: Date;
    @Index({ unique: true })
    @Column({ type: "varchar" })
    paymentId: string;
    @ManyToOne(() => Order, { onDelete: "CASCADE", nullable: true })
    @JoinColumn()
    orderId: Order;
}