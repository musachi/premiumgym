// src/clients-profile/dto/create-client-profile.dto.ts

import { IsOptional, IsNumber, IsJSON, IsString } from 'class-validator';

export class CreateClientProfileDto {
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
  @IsJSON()
  goals?: string;

  @IsOptional()
  @IsJSON()
  injuries?: string;

  @IsOptional()
  @IsString()
  medicalNotes?: string;
}