import { IsInt,IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateProductImageDto {
    @IsOptional()
    @IsInt()
    id: number;

    @IsOptional()
    @IsInt()
    @ApiProperty({ description: "ProductId" })
    productIdId: number;

    @IsString()
    @IsOptional()
    @ApiProperty({ description: "ProductId" })
    productIdUserKey: string;
}