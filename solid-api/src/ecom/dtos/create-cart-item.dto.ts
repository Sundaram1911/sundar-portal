import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';
import { IsOptional, IsString } from 'class-validator';

export class CreateCartItemDto {
    @IsOptional()
    @IsInt()
    @ApiProperty()
    quantity: number;

    @IsOptional()
    @IsInt()
    @ApiProperty()
    productIdId: number;

    @IsString()
    @IsOptional()
    @ApiProperty()
    productIdUserKey: string;

@IsOptional()
@IsInt()
@ApiProperty({ description: "CartId" })
cartIdId: number;


@IsString()
@IsOptional()
@ApiProperty({ description: "CartId" })
cartIdUserKey: string;

}