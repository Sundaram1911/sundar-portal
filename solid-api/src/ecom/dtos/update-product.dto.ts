import { IsInt, IsOptional, IsString, IsBoolean, IsNotEmpty, ValidateNested, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { UpdateProductVariantDto } from 'src/ecom/dtos/update-product-variant.dto';
import { UpdateProductImageDto } from 'src/ecom/dtos/update-product-image.dto';

export class UpdateProductDto {
    @IsOptional()
    @IsInt()
    id: number;

    @IsNotEmpty()
    @IsOptional()
    @IsString()
    @ApiProperty({ description: "Name" })
    name: string;

    @IsOptional()
    @IsString()
    @ApiProperty({ description: "Slug" })
    slug: string;

    @IsOptional()
    @IsString()
    @ApiProperty({ description: "Price" })
    price: string;

    @IsOptional()
    @IsInt()
    @ApiProperty({ description: "Quantity" })
    quantity: number;

    @IsOptional()
    @IsString()
    @ApiProperty({ description: "Original Price" })
    originalPrice: string;

    @IsOptional()
    @IsString()
    @ApiProperty({ description: "Discount" })
    discount: string;

    @IsOptional()
    @IsString()
    @ApiProperty({ description: "Description" })
    description: string;

    @IsOptional()
    @IsInt()
    @ApiProperty({ description: "Stock" })
    stock: number;

    @IsOptional()
    @IsString()
    @ApiProperty({ description: "Shipping Class" })
    shippingClass: string;

    @IsOptional()
    @IsBoolean()
    @ApiProperty({ description: "Featured" })
    featured: boolean;

    @IsOptional()
    @IsBoolean()
    @ApiProperty({ description: "Is Visible" })
    isVisible: boolean;

    @IsOptional()
    @IsString()
    @ApiProperty({ description: "SKU" })
    sku: string;

    @IsOptional()
    @IsInt()
    @ApiProperty({ description: "CategoryId" })
    categoryIdId: number;

    @IsString()
    @IsOptional()
    @ApiProperty({ description: "CategoryId" })
    categoryIdUserKey: string;

    @IsOptional()
    @ApiProperty()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => UpdateProductVariantDto)
    productVariants: UpdateProductVariantDto[];

    @IsOptional()
    @IsArray()
    @ApiProperty()
    productVariantsIds: number[];

    @IsString()
    @IsOptional()
    @ApiProperty()
    productVariantsCommand: string;

    @IsOptional()
    @IsArray()
    @ApiProperty()
    productImagesIds: number[];

    @IsString()
    @IsOptional()
    @ApiProperty()
    productImagesCommand: string;

    @IsOptional()
    @ApiProperty()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => UpdateProductImageDto)
    productImages: UpdateProductImageDto[];
}