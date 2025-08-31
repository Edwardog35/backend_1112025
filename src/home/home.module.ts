import { Module } from '@nestjs/common';
import { HomeController } from './home.controller';
import { UltimosProductosAgregadosService } from './ultimos-productos-agregados/ultimos-productos-agregados.service';
import { ProductsModule } from 'src/products/products.module';

@Module({
  controllers: [HomeController],
  providers: [UltimosProductosAgregadosService],
  imports: [ProductsModule]
})
export class HomeModule {}
