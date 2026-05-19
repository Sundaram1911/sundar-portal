import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { IsOptional, IsInt } from 'class-validator';

export class CreateAddressDto {
    @IsOptional()
    @IsString()
    @ApiProperty()
    fullName: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    phone: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    addressLine1: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    city: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    state: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    pincode: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    country: string;

    @IsOptional()
    @IsInt()
    @ApiProperty({ description: "UserId" })
    userIdId: number;

    @IsString()
    @IsOptional()
    @ApiProperty({ description: "UserId" })
    userIdUserKey: string;
}