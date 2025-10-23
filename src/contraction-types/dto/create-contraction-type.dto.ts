import { IsString } from 'class-validator';

export class CreateContractionTypeDto {
  @IsString()
  name: string;
}