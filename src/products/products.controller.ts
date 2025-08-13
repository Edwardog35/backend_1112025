import { Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ProductsService } from './products.service';


@Controller('products')
export class ProductsController {

    constructor(private readonly productsService: ProductsService){}
    
     @Get()
     getProducts(@Query('filter') filter?: string){
          return this.productsService.getProducts(filter);
     }
     
     @Get(':id')
     getProductById(@Param('id') id: string){
          return this.productsService.getProductById(Number(id));
     }

     @Post(':id')
     addProductToCart(@Param('id') id: string){
          return this.productsService.addProductToCart(Number(id));
     }

}
