import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateWorkoutExerciseDto {
  @IsInt()
  sessionId: number;

  @IsInt()
  exerciseId: number;

  @IsOptional()
  @IsInt()
  setsPlanned?: number;

  @IsOptional()
  @IsString()
  repsPlanned?: string;

  @IsOptional()
  @IsString()
  weightPlanned?: string;

  @IsOptional()
  @IsString()
  restBetweenSets?: string;

  @IsOptional()
  @IsInt()
  setsDone?: number;

  @IsOptional()
  @IsString()
  repsDone?: string;

  @IsOptional()
  @IsString()
  weightUsed?: string;

  @IsOptional()
  @IsString()
  timeSpent?: string;

  @IsOptional()
  @IsInt()
  repsInTime?: number;
}