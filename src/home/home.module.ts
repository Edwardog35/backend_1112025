import { Module } from '@nestjs/common';
import { HomeController } from './home.controller';
import { ProductsModule } from 'src/products/products.module';

@Module({
  controllers: [HomeController],
  providers: [],
  imports: [ProductsModule],
})
export class HomeModule {}
