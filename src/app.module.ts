import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { CartsModule } from './carts/carts.module';
import { EquipoModule } from './equipo/equipo.module';
import { EcommerceModule } from './ecommerce/ecommerce.module';
import { ModuleService } from './module/module.service';
import { ModuleController } from './module/module.controller';


@Module({
  imports: [ProductsModule, CartsModule, EquipoModule, EcommerceModule],
  controllers: [AppController, ModuleController],
  providers: [AppService, ModuleService],
})
export class AppModule {}
