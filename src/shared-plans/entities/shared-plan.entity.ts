import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Plan } from '../../plans/entities/plan.entity';
import { User } from '../../users/entities/user.entity';

@ObjectType()
export class SharedPlan {
  @Field(() => ID)
  id: number;

  @Field(() => Plan)
  plan: Plan;

  @Field(() => User)
  coach: User;

  @Field(() => Boolean)
  canEdit: boolean;
}