// src/roles/services/roles.service.ts

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateRoleDto } from '../dto/create-role.dto';
import { UpdateRoleDto } from '../dto/update-role.dto';

@Injectable()
export class RolesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateRoleDto) {
    return await this.prisma.roles.create({ data });
  }

  async findAll() {
    return await this.prisma.roles.findMany();
  }

  async findOne(id: number) {
    return await this.prisma.roles.findUnique({
      where: { id },
    });
  }

  async update(id: number, data: UpdateRoleDto) {
    return await this.prisma.roles.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    return await this.prisma.roles.delete({
      where: { id },
    });
  }
}