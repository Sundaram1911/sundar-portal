import { CommonEntity } from '@solidxai/core';
import { Entity, Column, Index, OneToMany } from 'typeorm';
import { Address } from 'src/ecom/entities/address.entity'

@Entity('euser')
export class Euser extends CommonEntity {
    @Column({ type: "varchar", nullable: true })
    name: string;

    @Index({ unique: true })
    @Column({ type: "varchar", nullable: true })
    email: string;

    @Column({ type: "varchar", nullable: true })
    phone: string;

    @Index({ unique: true })
    @Column({ type: "varchar", nullable: true })
    userId: string;

    @Column({ type: "varchar", nullable: true })
    role: string;

    @Column({ type: "varchar", nullable: true })
    password: string;

    @OneToMany(() => Address, address => address.userId, { cascade: true })
    address: Address[];
}