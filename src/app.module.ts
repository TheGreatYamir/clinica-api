import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ClientesModule } from './clientes/clientes.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // 👈 IMPORTANTÍSIMO
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    ClientesModule,
  ],
})
export class AppModule { }

