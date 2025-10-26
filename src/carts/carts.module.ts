import { Module } from '@nestjs/common';
import { CartsController } from './carts.controller';
import { CartsService } from './carts.service';
import { CartDao } from './dao/cart.dao';

@Module({
  controllers: [CartsController],
  providers: [CartsService, CartDao],
  exports: [CartsService],
})
export class CartsModule {}
