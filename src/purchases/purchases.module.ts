import { Module } from '@nestjs/common';
import { PurchasesController } from './purchases.controller';
import { PurchasesService } from './purchases.service';
import { ProductsModule } from 'src/products/products.module';
import { CartsModule } from 'src/carts/carts.module';

@Module({
  controllers: [PurchasesController],
  providers: [PurchasesService],
  imports: [ ProductsModule, CartsModule ]
})
export class PurchasesModule {}
