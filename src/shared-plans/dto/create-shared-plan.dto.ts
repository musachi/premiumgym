import { IsInt, IsUUID, IsBoolean } from 'class-validator';

export class CreateSharedPlanDto {
  @IsInt()
  planId: number;

  @IsUUID('all')
  coachId: string;

  @IsBoolean()
  canEdit: boolean;
}