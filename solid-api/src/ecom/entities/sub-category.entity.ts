import { CommonEntity } from '@solidxai/core';
import { Entity, Column, Index } from 'typeorm'

@Entity('sub_category')
export class SubCategory extends CommonEntity {
    @Index({ unique: true })
    @Column({ type: "varchar" })
    name: string;
}