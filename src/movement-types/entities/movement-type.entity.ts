import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class MovementType {
  @Field(() => ID)
  id: number;

  @Field(() => String)
  name: string;
}