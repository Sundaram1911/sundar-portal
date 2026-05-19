import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';
import { IsOptional } from 'class-validator';
import { IsString, ValidateNested, IsArray } from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateCartItemDto } from 'src/ecom/dtos/update-cart-item.dto';

export class CreateCartDto {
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