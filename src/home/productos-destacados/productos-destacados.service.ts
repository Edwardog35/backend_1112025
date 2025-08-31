import { Injectable } from '@nestjs/common';
import { ProductsService } from 'src/products/products.service';

@Injectable()
export class ProductosDestacadosService {

    constructor( private readonly productsService: ProductsService ) {};

    productosDestacados = () => {
        return this.productsService.getProducts();
    };

};