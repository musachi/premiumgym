// src/users/dto/create-user.dto.ts

import { IsString, IsEmail } from 'class-validator';

export class CreateUserDto {
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  passwordHash: string;

  roleId: number;
  coachId?: string;
}