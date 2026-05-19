import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { IsOptional, IsInt, IsNumber, IsNotEmpty } from 'class-validator';

export class CreateProductVariantDto {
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