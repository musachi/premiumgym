import { IsInt, IsString } from 'class-validator';

export class CreatePlanVersionDto {
  @IsInt()
  planId: number;

  @IsInt()
  versionNumber: number;

  @IsString()
  data: string;
}