import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Plan } from '../../plans/entities/plan.entity';
import { User } from '../../users/entities/user.entity';

@ObjectType()
export class WorkoutSession {
  @Field(() => ID)
  id: number;

  @Field(() => Plan)
  plan: Plan;

  @Field(() => User)
  client: User;

  @Field(() => Date)
  date: Date;

  @Field(() => Boolean)
  completed: boolean;

  @Field(() => String, { nullable: true })
  notes?: string;
}