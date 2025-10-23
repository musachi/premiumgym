import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Exercise } from '../../exercises/entities/exercise.entity';
import { User } from '../../users/entities/user.entity';

@ObjectType()
export class SharedExercise {
  @Field(() => ID)
  id: number;

  @Field(() => Exercise)
  exercise: Exercise;

  @Field(() => User)
  coach: User;

  @Field(() => Boolean)
  canEdit: boolean;
}