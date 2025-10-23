// src/exercises/entities/exercise.entity.ts

import {
  ObjectType,
  Field,
  ID
} from '@nestjs/graphql';
import { MuscleGroup } from '../../muscle-groups/entities/muscle-group.entity';
import { MovementType } from '../../movement-types/entities/movement-type.entity';
import { Equipment } from '../../equipment/entities/equipment.entity';
import { Position } from '../../positions/entities/position.entity';
import { ContractionType } from '../../contraction-types/entities/contraction-type.entity';

@ObjectType()
export class Exercise {
  @Field(() => ID)
  id: number;

  @Field(() => String)
  name: string;

  @Field(() => String, { nullable: true })
  shortName?: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => MovementType, { nullable: true })
  movementType?: MovementType;

  @Field(() => MuscleGroup, { nullable: true })
  muscleGroup?: MuscleGroup;

  @Field(() => Equipment, { nullable: true })
  equipment?: Equipment;

  @Field(() => Position, { nullable: true })
  position?: Position;

  @Field(() => ContractionType, { nullable: true })
  contractionType?: ContractionType;

  @Field(() => String, { nullable: true })
  type?: string;

  @Field(() => String, { nullable: true })
  crossfitVariant?: string; // JSON
}