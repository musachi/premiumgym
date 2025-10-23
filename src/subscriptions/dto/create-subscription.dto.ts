import { IsUUID, IsInt, IsString, IsNumber, IsOptional } from 'class-validator';


export class CreateSubscriptionDto {
  @IsUUID('all')
  userId: string;

  @IsInt()
  planId: number;

  @IsString()
  stripeSubscriptionId: string;

  @IsString()
  status: string;

  @IsString()
  startDate: string;

  @IsOptional()
  @IsString()
  endDate?: string;

  @IsOptional()
  @IsString()
  paymentMethod?: string;
}