import { IsInt,IsOptional, IsString, ValidateNested, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { UpdateCartItemDto } from 'src/ecom/dtos/update-cart-item.dto';

export class UpdateCartDto {
    @IsOptional()
    @IsInt()
    id: number;

    @IsOptional()
    @IsInt()
    @ApiProperty()
    userIdId: number;

    @IsString()
    @IsOptional()
    @ApiProperty()
    userIdUserKey: string;

@IsOptional()
@ApiProperty()
@IsArray()
@ValidateNested({ each : true })
@Type(() => UpdateCartItemDto)
cartItems: UpdateCartItemDto[];


@IsOptional()
@IsArray()
@ApiProperty()
cartItemsIds: number[];


@IsString()
@IsOptional()
@ApiProperty()
cartItemsCommand: string;

}