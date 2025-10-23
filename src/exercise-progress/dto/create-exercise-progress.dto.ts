import { IsUUID, IsInt, IsOptional, IsNumber, IsDate } from 'class-validator';

export class CreateExerciseProgressDto {
  @IsUUID('all')
  clientId: string;

  @IsInt()
  exerciseId: number;

  @IsOptional()
  @IsNumber()
  maxWeightLifted?: number;

  @IsOptional()
  @IsNumber()
  lastWeightUsed?: number;

  @IsOptional()
  @IsDate()
  lastSessionDate?: Date;
}