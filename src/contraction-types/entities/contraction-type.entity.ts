import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class ContractionType {
  @Field(() => ID)
  id: number;

  @Field(() => String)
  name: string;
}