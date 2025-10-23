// src/roles/resolver/roles.resolver.ts

import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { CreateRoleDto } from '../dto/create-role.dto';
import { RolesService } from '../services/roles.service';
import { Role } from '../entities/role.entity';

@Resolver(() => Role)
export class RolesResolver {
  constructor(private readonly rolesService: RolesService) {}

  @Query(() => [Role])
  async roles() {
    return await this.rolesService.findAll();
  }

  @Query(() => Role)
  async role(@Args('id') id: number) {
    return await this.rolesService.findOne(id);
  }

  @Mutation(() => Role)
  async createRole(@Args('data') data: CreateRoleDto) {
    return await this.rolesService.create(data);
  }
}