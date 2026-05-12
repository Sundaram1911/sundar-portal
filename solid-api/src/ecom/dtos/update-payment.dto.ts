import { IsInt,IsOptional, IsString, IsNumber, IsDate } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdatePaymentDto {
    @IsOptional()
    @IsInt()
    id: number;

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