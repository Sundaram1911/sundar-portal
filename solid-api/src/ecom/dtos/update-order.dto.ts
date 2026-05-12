import { IsInt,IsOptional, IsString, IsNumber, ValidateNested, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { UpdateOrderItemDto } from 'src/ecom/dtos/update-order-item.dto';

export class UpdateOrderDto {
    @IsOptional()
    @IsInt()
    id: number;

    @IsOptional()
    @IsString()
    @ApiProperty({ description: "Amount" })
    amount: string;

    @IsOptional()
    @IsString()
    @ApiProperty({ description: "Address" })
    address: string;

    @IsOptional()
    @IsString()
    @ApiProperty({ description: "Order Number" })
    orderNumber: string;

    @IsOptional()
    @IsNumber()
    @ApiProperty()
    subTotal: number;

    @IsOptional()
    @IsNumber()
    @ApiProperty()
    discount: number;

    @IsOptional()
    @IsNumber()
    @ApiProperty()
    totalAmount: number;

    @IsOptional()
    @IsNumber()
    @ApiProperty()
    tax: number;

    @IsOptional()
    @IsNumber()
    @ApiProperty()
    shippingCharge: number;

    @IsOptional()
    @IsString()
    @ApiProperty()
    paymentStatus: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    orderStatus: string;

    @IsOptional()
    @IsInt()
    @ApiProperty()
    userIdId: number;

    @IsString()
    @IsOptional()
    @ApiProperty()
    userIdUserKey: string;

    @IsOptional()
    @IsInt()
    @ApiProperty()
    addressIdId: number;

    @IsString()
    @IsOptional()
    @ApiProperty()
    addressIdUserKey: string;

    @IsOptional()
    @ApiProperty()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => UpdateOrderItemDto)
    orderItems: UpdateOrderItemDto[];

    @IsOptional()
    @IsArray()
    @ApiProperty()
    orderItemsIds: number[];

    @IsString()
    @IsOptional()
    @ApiProperty()
    orderItemsCommand: string;
}