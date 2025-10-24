import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { UsersModule } from 'src/users/users.module';
import { ProductsModule } from 'src/products/products.module';

@Module({
  controllers: [AdminController],
  imports: [UsersModule, ProductsModule],
})
export class AdminModule {}
