import { CommonEntity } from '@solidxai/core';
import { Entity, Column, JoinColumn, ManyToOne, Index } from 'typeorm';
import { Order } from 'src/ecom/entities/order.entity'

@Entity('shipment')
export class Shipment extends CommonEntity {
    @Column({ type: "varchar", nullable: true })
    courier: string;
    @Column({ type: "varchar", nullable: true })
    trackingNumber: string;
    @Column({ type: "varchar", nullable: true })
    status: string;
    @ManyToOne(() => Order, { onDelete: "CASCADE", nullable: true })
    @JoinColumn()
    orderId: Order;
    @Index({ unique: true })
    @Column({ type: "varchar" })
    shipmentId: string;
}