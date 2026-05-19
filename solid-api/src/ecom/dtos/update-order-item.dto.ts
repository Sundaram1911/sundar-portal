import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, IsInt } from 'class-validator';

export class UpdateOrderItemDto {
    @IsOptional()
    @IsInt()
    @ApiProperty()
    id: number;

    @IsOptional()
    @IsString()
    @ApiProperty()
    orderItemId: string;

    @IsOptional()
    @IsInt()
    @ApiProperty()
    quantity: number;

    @IsOptional()
    @IsNumber()
    @ApiProperty()
    price: number;

    @IsOptional()
    @IsInt()
    @ApiProperty()
    productIdId: number;

    @IsOptional()
    @IsInt()
    @ApiProperty()
    productVariantIdId: number;

    @IsOptional()
    @IsInt()
    @ApiProperty()
    orderIdId: number;

    @IsString()
    @IsOptional()
    @ApiProperty()
    productIdUserKey: string;
}
