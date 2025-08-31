import { Module } from '@nestjs/common';
import { HomeController } from './home.controller';
import { UltimosProductosAgregadosService } from './ultimos-productos-agregados/ultimos-productos-agregados.service';
import { ProductsModule } from 'src/products/products.module';
import { ProductosDestacadosService } from './productos-destacados/productos-destacados.service';
import { ProductosPorCategoriaService } from './productos-por-categoria/productos-por-categoria.service';

@Module({
  controllers: [HomeController],
  providers: [UltimosProductosAgregadosService, ProductosDestacadosService, ProductosPorCategoriaService],
  imports: [ProductsModule]
})
export class HomeModule {}
