import { CommonEntity } from '@solidxai/core';
import { Entity, Column, Index, OneToMany } from 'typeorm';
import { Product } from 'src/ecom/entities/product.entity'

@Entity('category')
export class Category extends CommonEntity {
    @Index({ unique: true })
    @Column({ type: "varchar" })
    name: string;
    @Index({ unique: true })
    @Column({ type: "varchar" })
    slug: string;
    @Column({ type: "text", nullable: true })
    description: string;
    @OneToMany(() => Product, product => product.categoryId, { cascade: true })
    products: Product[];
}