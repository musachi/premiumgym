import { IsInt, IsUUID, IsBoolean } from 'class-validator';

export class CreateSharedExerciseDto {
  @IsInt()
  exerciseId: number;

  @IsUUID('all')
  coachId: string;

  @IsBoolean()
  canEdit: boolean;
}