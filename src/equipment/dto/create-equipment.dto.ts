import { IsString } from 'class-validator';

export class CreateEquipmentDto {
  @IsString()
  name: string;
}