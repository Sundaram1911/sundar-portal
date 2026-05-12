import { IsInt,IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCartItemDto {
    @IsOptional()
    @IsInt()
    id: number;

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