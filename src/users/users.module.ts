import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { CartsModule } from 'src/carts/carts.module';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  imports: [CartsModule],
  exports: [UsersService],
})
export class UsersModule {}
