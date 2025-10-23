// src/roles/entities/role.entity.ts

import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class Role {
  @Field(() => ID)
  id: number;

  @Field(() => String)
  name: string;

  @Field(() => Boolean)
  isPaid: boolean;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => Date)
  createdAt: Date;
}