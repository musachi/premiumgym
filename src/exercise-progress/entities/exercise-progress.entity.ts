import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from '../../users/entities/user.entity';
import { Exercise } from '../../exercises/entities/exercise.entity';

@ObjectType()
export class ExerciseProgress {
  @Field(() => ID)
  id: number;

  @Field(() => User)
  client: User;

  @Field(() => Exercise)
  exercise: Exercise;

  @Field(() => Number, { nullable: true })
  maxWeightLifted?: number;

  @Field(() => Number, { nullable: true })
  lastWeightUsed?: number;

  @Field(() => Date, { nullable: true })
  lastSessionDate?: Date;
}