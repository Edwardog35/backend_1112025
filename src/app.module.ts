import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { CartsModule } from './carts/carts.module';
import { EquipoModule } from './equipo/equipo.module';
import { EcommerceModule } from './ecommerce/ecommerce.module';
import { PurchasesModule } from './purchases/purchases.module';
import { HomeModule } from './home/home.module';


@Module({
  imports: [ProductsModule, CartsModule, EquipoModule, EcommerceModule, PurchasesModule, HomeModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
