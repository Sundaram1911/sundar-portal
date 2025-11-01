import { IsInt,IsOptional, IsString, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateProductDto {
    @IsOptional()
    @IsInt()
    id: number;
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
}