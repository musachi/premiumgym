// prisma.service.ts

import { Injectable, OnApplicationBootstrap, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnApplicationBootstrap, OnModuleDestroy {
  async onApplicationBootstrap() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect(); 
  }
}