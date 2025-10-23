import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from '../../users/entities/user.entity';

@ObjectType()
export class Plan {
  @Field(() => ID)
  id: number;

  @Field(() => String)
  name: string;

  @Field(() => User)
  coach: User;

  @Field(() => Number, { nullable: true })
  durationWeeks?: number;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}