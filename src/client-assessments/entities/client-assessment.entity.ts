import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from '../../users/entities/user.entity';

@ObjectType()
export class ClientAssessment {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  clientId: string;

  @Field(() => User)
  client: User;

  @Field(() => Date)
  date: Date;

  @Field(() => Number, { nullable: true })
  height?: number;

  @Field(() => Number, { nullable: true })
  weight?: number;

  @Field(() => Number, { nullable: true })
  neck?: number;

  @Field(() => Number, { nullable: true })
  waist?: number;

  @Field(() => Number, { nullable: true })
  hip?: number;

  @Field(() => Number, { nullable: true })
  bodyfatPercentage?: number;

  @Field(() => Number, { nullable: true })
  bmi?: number;

  @Field(() => Number, { nullable: true })
  flexibilityTestScore?: number;

  @Field(() => Number, { nullable: true })
  strengthTestScore?: number;

  @Field(() => String, { nullable: true })
  enduranceTestTime?: string;

  @Field(() => String, { nullable: true })
  notes?: string;

  @Field(() => [String], { nullable: true })
  goals?: string[];

  @Field(() => [String], { nullable: true })
  injuries?: string[];

  @Field(() => String, { nullable: true })
  medicalNotes?: string;

  @Field(() => [String], { nullable: true })
  activityHistory?: string[];

  @Field(() => [String], { nullable: true })
  availableDays?: string[];

  @Field(() => Number, { nullable: true })
  sessionDuration?: number;

  @Field(() => String, { nullable: true })
  trainingLocation?: string;

  @Field(() => [String], { nullable: true })
  equipmentAvailable?: string[];
}
