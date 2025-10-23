// src/client-assessments/dto/create-client-assessment.dto.ts

import { IsString, IsDate, IsOptional, IsNumber } from 'class-validator';

export class CreateClientAssessmentDto {
  @IsString()
  clientId: string;

  @IsOptional()
  @IsDate()
  date?: Date;

  @IsOptional()
  @IsNumber()
  height?: number;

  @IsOptional()
  @IsNumber()
  weight?: number;

  @IsOptional()
  @IsNumber()
  neck?: number;

  @IsOptional()
  @IsNumber()
  waist?: number;

  @IsOptional()
  @IsNumber()
  hip?: number;

  @IsOptional()
  @IsNumber()
  bodyfatPercentage?: number;

  @IsOptional()
  @IsNumber()
  bmi?: number;

  @IsOptional() 
  @IsNumber()
  flexibilityTestScore?: number;

  @IsOptional()
  @IsNumber()
  strengthTestScore?: number;

  @IsOptional()
  @IsString()
  enduranceTestTime?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}