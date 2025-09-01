import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ProductsService } from 'src/products/products.service';

@ApiTags("Documentación Home:")
@Controller('home')
export class HomeController {

    constructor( private readonly productsService: ProductsService ){};

    @ApiResponse({ status: 200, description: "Ultimos productos" })
    @ApiOperation({ summary: "Ultimos productos agregados", description: "Muestra los ultimos 5 productos agregados" })
    @Get('ultimos-productos-agregados')
    ultimosProductosAgregados() {
        return this.productsService.getProducts().slice(-5).reverse();
    };

    @ApiResponse({ status: 200, description: "Productos destacados" })
    @ApiOperation({ summary: "Productos destacados", description: "Muestra todos los productos destacados" })
    @ApiQuery({ name: 'outstanding', required: true, type: String, description: 'Si es un Producto destacado no (obligatorio)', enum: [ "true", "false" ] })
    @Get('productos-destacados')
    productosDestacados(@Query('outstanding') outstanding: string) {
        const outstandingTrue = outstanding?.toLowerCase().trim() === "true" ? true : false;
        return this.productsService.getProducts().filter(product => product.outstanding === outstandingTrue);
    };

    @ApiResponse({ status: 200, description: "Productos por categoria" })
    @ApiOperation({ summary: "Productos por categoria", description: "Muestra todos los productos de una categoria determinada" })
    @ApiQuery({ name: 'category', required: true, type: String, description: 'Categoría del producto (obligatorio)', enum: [ "chaquetas", "pantalones", "zapatillas", "polerones", "vestidos", "camisas", "faldas", "buzos", "sandalias" ] })
    @Get('productos-por-categoria')
    productosPorCategoria(@Query('category') category: string) {
        return this.productsService.getProducts().filter(product => product.category === category.toLowerCase().trim());
    };

    @ApiResponse({ status: 200, description: "Productos por estado" })
    @ApiOperation({ summary: "Productos por estado", description: "Muestra todos los productos de un estado determinado" })
    @ApiQuery({ name: 'state', required: true, type: String, description: 'Categoría del producto (obligatorio)', enum: [ "sin detalle", "como nuevo", "poco uso" ] })
    @Get('productos-por-estado')
    productosPorEstado(@Query('state') state: string) {
        return this.productsService.getProducts().filter(product => product.state === state.toLowerCase().trim());
    };

};
