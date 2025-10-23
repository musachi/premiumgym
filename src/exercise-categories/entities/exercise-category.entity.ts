
import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Exercise } from 'src/exercises/entities/exercise.entity';

@ObjectType()
export class ExerciseCategory {
  @Field(() => ID)
  id: number;

  @Field(() => String)
  name: string;

  @Field(() => Boolean)
  displacement: boolean;

  @Field(() => String, { nullable: true })
  metabolicType?: string;

  @Field(() => [Exercise], { nullable: true })
  exercises?: Exercise[];
}