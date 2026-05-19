import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';
import { IsOptional } from 'class-validator';
import { IsString } from 'class-validator';

export class CreateProductImageDto {
    @IsOptional()
    @IsInt()
    @ApiProperty({ description: "ProductId" })
    productIdId: number;

    @IsString()
    @IsOptional()
    @ApiProperty({ description: "ProductId" })
    productIdUserKey: string;
}