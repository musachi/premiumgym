// src/roles/dto/create-role.dto.ts

import { Field } from '@nestjs/graphql';
import { IsString, IsBoolean, IsOptional } from 'class-validator';

export class CreateRoleDto {
  @Field()
  @IsString()
  name: string;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  description?: string;

  @Field()
  @IsBoolean()
  isPaid: boolean;
}