import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { IsOptional, IsNumber, IsDate, IsInt } from 'class-validator';

export class CreatePaymentDto {
    @IsOptional()
    @IsString()
    @ApiProperty()
    paymentMethod: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    transactionId: string;

    @IsOptional()
    @IsNumber()
    @ApiProperty()
    amount: number;

    @IsOptional()
    @IsString()
    @ApiProperty()
    status: string;

    @IsOptional()
    @IsDate()
    @ApiProperty()
    paidAt: Date;

    @IsOptional()
    @IsInt()
    @ApiProperty()
    orderIdId: number;

    @IsString()
    @IsOptional()
    @ApiProperty()
    orderIdUserKey: string;
}