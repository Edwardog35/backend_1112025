import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { CartsModule } from './carts/carts.module';
import { EquipoModule } from './equipo/equipo.module';
import { EcommerceModule } from './ecommerce/ecommerce.module';


@Module({
  imports: [ProductsModule, CartsModule, EquipoModule, EcommerceModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
