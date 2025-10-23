// src/clients-profile/entities/client-profile.entity.ts

import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class ClientProfile {
  @Field(() => ID)
  user_id: string;

  @Field(() => Number, { nullable: true })
  height?: number;

  @Field(() => Number, { nullable: true })
  weight?: number;

  @Field(() => Number, { nullable: true })
  neck?: number;

  @Field(() => Number, { nullable: true })
  waist?: number;

  @Field(() => Number, { nullable: true })
  hip?: number;

  @Field(() => Number, { nullable: true })
  bodyfatPercentage?: number;

  @Field(() => Number, { nullable: true })
  bmi?: number;

  @Field(() => [String], { nullable: true })
  goals?: string[];

  @Field(() => [String], { nullable: true })
  injuries?: string[];

  @Field(() => String, { nullable: true })
  medicalNotes?: string;

  @Field(() => Date)
  createdAt: Date;
}