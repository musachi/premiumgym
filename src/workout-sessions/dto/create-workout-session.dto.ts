import { IsUUID, IsDate, IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateWorkoutSessionDto {
  @IsUUID('all')
  planId: string;

  @IsUUID('all')
  clientId: string;

  @IsDate()
  date: Date;

  @IsOptional()
  @IsBoolean()
  completed?: boolean;

  @IsOptional()
  @IsString()
  notes?: string;
}