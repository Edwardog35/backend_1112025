import { Module } from '@nestjs/common';
import { PurchasesController } from './purchases.controller';
import { PurchasesService } from './purchases.service';
import { ProductsModule } from 'src/products/products.module';
import { CartsModule } from 'src/carts/carts.module';
import { OrdersModule } from 'src/orders/orders.module';
import { CartDao } from 'src/carts/dao/cart.dao';

@Module({
  controllers: [PurchasesController],
  providers: [PurchasesService],
  imports: [ProductsModule, CartsModule, OrdersModule],
})
export class PurchasesModule {}
