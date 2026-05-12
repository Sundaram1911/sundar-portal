import { CommonEntity } from '@solidxai/core';
import { Entity, Column, Index, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { Category } from 'src/ecom/entities/category.entity';
import { ProductVariant } from 'src/ecom/entities/product-variant.entity';
import { ProductImage } from 'src/ecom/entities/product-image.entity';

//import { ProductImage } from 'src/ecom/entities/product-image.entity'
@Entity('product')
export class Product extends CommonEntity {
    @Index({ unique: true })
    @Column({ type: "varchar", nullable: true })
    name: string;

    @Column({ type: "varchar", nullable: true })
    slug: string;

    @Column({ type: "varchar", nullable: true })
    price: string;

    @Column({ type: "integer", nullable: true })
    quantity: number;

    @Column({ type: "varchar", nullable: true })
    originalPrice: string;

    @Column({ type: "varchar", nullable: true })
    discount: string;

    @Column({ type: "varchar", nullable: true })
    description: string;

    @Column({ type: "integer", nullable: true })
    stock: number;

    @Column({ type: "varchar", nullable: true })
    shippingClass: string;

    @Column({ type: "boolean", nullable: true, default: false })
    featured: boolean = false;

    @Column({ type: "boolean", nullable: true, default: false })
    isVisible: boolean = false;

    @Column({ type: "varchar", nullable: true })
    sku: string;

    @ManyToOne(() => Category, { onDelete: "CASCADE", nullable: true })
    @JoinColumn()
    categoryId: Category;

    @OneToMany(() => ProductVariant, productVariant => productVariant.productId, { cascade: true })
    productVariants: ProductVariant[];

    @OneToMany(() => ProductImage, productImage => productImage.productId, { cascade: true })
    productImages: ProductImage[];
}