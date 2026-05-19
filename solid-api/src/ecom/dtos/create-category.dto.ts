import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { IsNotEmpty, IsOptional, ValidateNested, IsArray } from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateProductDto } from 'src/ecom/dtos/update-product.dto';

export class CreateCategoryDto {
    @IsNotEmpty()
    @IsString()
    @ApiProperty()
    name: string;

    @IsNotEmpty()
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