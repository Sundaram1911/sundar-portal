import { IsInt,IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateShipmentDto {
    @IsOptional()
    @IsInt()
    id: number;

    @IsOptional()
    @IsString()
    @ApiProperty()
    courier: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    trackingNumber: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    status: string;

    @IsOptional()
    @IsInt()
    @ApiProperty()
    orderIdId: number;

    @IsString()
    @IsOptional()
    @ApiProperty()
    orderIdUserKey: string;
}