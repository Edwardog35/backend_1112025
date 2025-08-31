import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UltimosProductosAgregadosService } from './ultimos-productos-agregados/ultimos-productos-agregados.service';
import { ProductosDestacadosService } from './productos-destacados/productos-destacados.service';
import { ProductosPorCategoriaService } from './productos-por-categoria/productos-por-categoria.service';

@ApiTags("Documentación Home:")
@Controller('home')
export class HomeController {

    constructor( 
        private readonly ultimosProductosAgregadosService: UltimosProductosAgregadosService,
        private readonly productosDestacadosService: ProductosDestacadosService,
        private readonly productosPorCategoriaService: ProductosPorCategoriaService
    ){};

    @ApiResponse({ status: 200, description: "Ultimos productos" })
    @ApiOperation({ summary: "Ultimos productos agregados", description: "Muestra los ultimos 5 productos agregados" })
    @Get('ultimos-productos-agregados')
    ultimosProductosAgregados() {
        return this.ultimosProductosAgregadosService.ultimosProductosAgregados().slice(-5);
    };

    @ApiResponse({ status: 200, description: "Productos destacados" })
    @ApiOperation({ summary: "Productos destacados", description: "Muestra todos los productos destacados" })
    @Get('productos-destacados')
    productosDestacados() {
        return this.productosDestacadosService.productosDestacados().filter(product => product.outstanding);
    };

    @ApiResponse({ status: 200, description: "Productos por categoria" })
    @ApiOperation({ summary: "Productos por categoria", description: "Muestra todos los productos de una categoria determinada" })
    @ApiQuery({ name: 'category', required: true, type: String, description: 'Categoría del producto (obligatorio)', example: "chaquetas" })
    @Get('productos-por-categoria')
    productosPorCategoria(@Query('category') category: string) {
        return this.productosPorCategoriaService.productosPorCategoria().filter(product => product.category === category.toLowerCase().trim());
    };

};
