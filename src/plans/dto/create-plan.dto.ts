import { IsString, IsUUID, IsNumber, IsOptional } from 'class-validator'; // ✅ Aquí estaba el problema

export class CreatePlanDto {
  @IsString()
  name: string;

  @IsUUID('all')
  coachId: string;

  @IsOptional() // ✅ Ahora sí funciona
  @IsNumber()
  durationWeeks?: number;
}