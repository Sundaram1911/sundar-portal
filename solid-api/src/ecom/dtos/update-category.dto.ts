import { IsInt,IsOptional, IsString, IsNotEmpty, ValidateNested, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { UpdateProductDto } from 'src/ecom/dtos/update-product.dto';

export class UpdateCategoryDto {
    @IsOptional()
    @IsInt()
    id: number;

    @IsNotEmpty()
    @IsOptional()
    @IsString()
    @ApiProperty()
    name: string;

    @IsNotEmpty()
    @IsOptional()
    @IsString()
    @ApiProperty()
    slug: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    description: string;

    @IsOptional()
    @ApiProperty()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => UpdateProductDto)
    products: UpdateProductDto[];

    @IsOptional()
    @IsArray()
    @ApiProperty()
    productsIds: number[];

    @IsString()
    @IsOptional()
    @ApiProperty()
    productsCommand: string;
}