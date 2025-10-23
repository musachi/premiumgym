import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Role } from '../../roles/entities/role.entity';
import { User } from '../../users/entities/user.entity';

@ObjectType()
export class Subscription {
  @Field(() => ID)
  id: number;

  @Field(() => User)
  user: User;

  @Field(() => Role)
  plan: Role;

  @Field(() => String)
  stripeSubscriptionId: string;

  @Field(() => String)
  status: string;

  @Field(() => String)
  startDate: string;

  @Field(() => String, { nullable: true })
  endDate?: string;
}