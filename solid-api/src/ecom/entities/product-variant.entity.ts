import { CommonEntity } from '@solidxai/core';
import { Entity, Column, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Product } from 'src/ecom/entities/product.entity'

@Entity('product_variant')
export class ProductVariant extends CommonEntity {
    @Column({ type: "varchar", nullable: true })
    size: string;
    @Column({ type: "varchar", nullable: true })
    color: string;
    @Column({ type: "integer", nullable: true })
    stock: number;
    @Column({ type: "decimal", nullable: true })
    price: number;
    @Index({ unique: true })
    @Column({ type: "varchar" })
    sku: string;
    @ManyToOne(() => Product, { onDelete: "CASCADE", nullable: true })
    @JoinColumn()
    productId: Product;
}