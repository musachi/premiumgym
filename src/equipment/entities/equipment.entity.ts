import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class Equipment {
  @Field(() => ID)
  id: number;

  @Field(() => String)
  name: string;
}