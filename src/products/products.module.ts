import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { ProductDao } from './dao/product.dao';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService, ProductDao],
  exports: [ProductsService, ProductDao],
})
export class ProductsModule {}
