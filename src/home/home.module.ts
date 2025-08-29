import { Module } from '@nestjs/common';
import { HomeController } from './home.controller';

import { DestacadosService } from './destacados/destacados.service';
import { ProductsModule } from 'src/products/products.module';
import { ProductsService } from 'src/products/products.service';

@Module({
  controllers: [HomeController],
  providers: [ DestacadosService, ProductsService],
  imports: [ProductsModule]
})
export class HomeModule {}
