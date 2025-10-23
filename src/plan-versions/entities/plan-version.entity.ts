import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Plan } from '../../plans/entities/plan.entity';

@ObjectType()
export class PlanVersion {
  @Field(() => ID)
  id: number;

  @Field(() => Plan)
  plan: Plan;

  @Field(() => Number)
  versionNumber: number;

  @Field(() => String)
  data: string; // JSON
}