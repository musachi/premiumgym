import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class MuscleGroup {
  @Field(() => ID)
  id: number;

  @Field(() => String)
  name: string;
}