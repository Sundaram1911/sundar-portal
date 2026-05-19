import { IsInt,IsOptional, IsString, IsNumber, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateProductVariantDto {
    @IsOptional()
    @IsInt()
    id: number;

    @IsOptional()
    @IsString()
    @ApiProperty()
    size: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    color: string;

    @IsOptional()
    @IsInt()
    @ApiProperty()
    stock: number;

    @IsOptional()
    @IsNumber()
    @ApiProperty()
    price: number;

    @IsNotEmpty()
    @IsOptional()
    @IsString()
    @ApiProperty()
    sku: string;

    @IsOptional()
    @IsInt()
    @ApiProperty({ description: "ProductId" })
    productIdId: number;

    @IsString()
    @IsOptional()
    @ApiProperty({ description: "ProductId" })
    productIdUserKey: string;
}