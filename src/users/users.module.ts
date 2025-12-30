import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
//import { UsersController } from './users.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule], // 👈 ESTO FALTABA
  providers: [UsersService],
  exports: [UsersService],
  //controllers: [UsersController],
})
export class UsersModule {}
