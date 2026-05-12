import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { IsOptional, IsInt } from 'class-validator';

export class CreateShipmentDto {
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