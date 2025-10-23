import { ObjectType, Field, ID } from '@nestjs/graphql';
import { WorkoutSession } from '../../workout-sessions/entities/workout-session.entity';
import { Exercise } from '../../exercises/entities/exercise.entity';

@ObjectType()
export class WorkoutExercise {
  @Field(() => ID)
  id: number;

  @Field(() => WorkoutSession)
  session: WorkoutSession;

  @Field(() => Exercise)
  exercise: Exercise;

  @Field(() => Number, { nullable: true })
  setsPlanned?: number;

  @Field(() => String, { nullable: true })
  repsPlanned?: string;

  @Field(() => String, { nullable: true })
  weightPlanned?: string;

  @Field(() => String, { nullable: true })
  restBetweenSets?: string;

  @Field(() => Number, { nullable: true })
  setsDone?: number;

  @Field(() => String, { nullable: true })
  repsDone?: string;

  @Field(() => String, { nullable: true })
  weightUsed?: string;

  @Field(() => String, { nullable: true })
  timeSpent?: string;

  @Field(() => Number, { nullable: true })
  repsInTime?: number;
}