import { CommonEntity } from '@solidxai/core';
import { Entity, Column, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Product } from 'src/ecom/entities/product.entity'

@Entity('product_image')
export class ProductImage extends CommonEntity {
    @ManyToOne(() => Product, { onDelete: "CASCADE", nullable: true })
    @JoinColumn()
    productId: Product;


    @Index({ unique: true })
    @Column({ type: "varchar" })
    imageId: string;
}