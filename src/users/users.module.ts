import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { CartsModule } from 'src/carts/carts.module';
import { UserDao } from './dao/user.dao';

@Module({
  controllers: [UsersController],
  providers: [UsersService, UserDao],
  imports: [CartsModule],
  exports: [UsersService, UserDao],
})
export class UsersModule {}
