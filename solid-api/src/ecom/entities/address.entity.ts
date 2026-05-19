import { CommonEntity } from '@solidxai/core';
import { Entity, Column, JoinColumn, ManyToOne, Index } from 'typeorm';
import { Euser } from 'src/ecom/entities/euser.entity'

@Entity('address')
export class Address extends CommonEntity {
    @Column({ type: "varchar", nullable: true })
    fullName: string;

    @Column({ type: "varchar", nullable: true })
    phone: string;

    @Column({ type: "text", nullable: true })
    addressLine1: string;

    @Column({ type: "varchar", nullable: true })
    city: string;

    @Column({ type: "varchar", nullable: true })
    state: string;

    @Column({ type: "varchar", nullable: true })
    pincode: string;

    @Column({ type: "varchar", nullable: true })
    country: string;

    @ManyToOne(() => Euser, { onDelete: "CASCADE", nullable: true })
    @JoinColumn()
    userId: Euser;


    @Index({ unique: true })
    @Column({ type: "varchar" })
    addressId: string;
}