import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import CreateProductDto from './dtos/createProduct.dto';
import UpdateProductDto from './dtos/updateProduct.dto';
import { ApiQuery, ApiResponse } from '@nestjs/swagger';


@Controller('products')
export class ProductsController {

     constructor( private readonly productsService: ProductsService ){};
    
     @ApiResponse({ status: 200, description: "Todos los productos.." })
     @ApiResponse({ status: 404, description: "Esa categoria no existe.." })
     @ApiQuery({ name: 'category', required: false, type: String, description: 'Categoría del producto (opcional)' })
     @Get()
     getProducts(@Query('category') category?: string) {
          return this.productsService.getProducts(category);
     }
     
     @ApiResponse({ status: 200, description: "Producto obtenido por el id.." })
     @ApiResponse({ status: 404, description: "Ese producto no existe.." })
     @Get(':id')
     getProductById(@Param('id') id: string) {
          return this.productsService.getProductById(Number(id));
     }

     @ApiResponse({ status: 200, description: "Producto creado con exito.." })
     @ApiResponse({ status: 400, description: "Ese producto con ese nombre ya existe.." })
     @Post()
     createProduct(@Body() createProductDto: CreateProductDto) {
          return this.productsService.createProduct(createProductDto);
     };

     @ApiResponse({ status: 200, description: "Producto modificado por el id.." })
     @ApiResponse({ status: 404, description: "Ese producto no existe.." })
     @Patch(':id')
     updateProduct(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
          return this.productsService.updateProduct(+id, updateProductDto);
     };

     @ApiResponse({ status: 200, description: "Producto eliminado por el id.." })
     @ApiResponse({ status: 404, description: "Ese producto no existe.." })
     @Delete(':id')
     deleteProduct(@Param('id') id: string) {
          return this.productsService.deleteProduct(+id);
     };

     @ApiResponse({ status: 200, description: "Producto agregado al carrito por el id.." })
     @ApiResponse({ status: 404, description: "Ese producto o carrito no existe.." })
     @Post(':pid/carts/:cid')
     addProductToCart(@Param('pid') pid: string, @Param('cid') cid: string) {
          return this.productsService.addProductToCart(+pid, +cid);
     }

}
