import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { IsOptional, ValidateNested, IsArray, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateAddressDto } from 'src/ecom/dtos/update-address.dto';

export class CreateEuserDto {
    @IsOptional()
    @IsString()
    @ApiProperty()
    name: string;

    @IsNotEmpty()
    @IsString()
    @ApiProperty()
    email: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    phone: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    role: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    password: string;

    @IsOptional()
    @ApiProperty()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => UpdateAddressDto)
    address: UpdateAddressDto[];

    @IsOptional()
    @IsArray()
    @ApiProperty()
    addressIds: number[];

    @IsString()
    @IsOptional()
    @ApiProperty()
    addressCommand: string;
}