import { IsString, IsBoolean, IsOptional } from 'class-validator';

export class CreateExerciseCategoryDto {
  @IsString()
  name: string;

  @IsBoolean()
  displacement: boolean;

  @IsOptional()
  @IsString()
  metabolicType?: string;
}