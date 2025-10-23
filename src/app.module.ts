// src/app.module.ts

import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { RolesModule } from './roles/roles.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: 'schema.gql',
      sortSchema: true,
      playground: true, // Interfaz gráfica para probar
    }),
    PrismaModule,
    RolesModule,
    //UsersModule,
    //ClientAssessmentsModule,
    //ClientsProfileModule,
    //ExercisesModule,
    //PlansModule,
    //Otros módulos...
  ],
})
export class AppModule {}