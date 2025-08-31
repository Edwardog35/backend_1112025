import { Injectable } from '@nestjs/common';
import { ProductsService } from 'src/products/products.service';

@Injectable()
export class UltimosProductosAgregadosService {

    constructor( private readonly productsService: ProductsService ) {};

    ultimosProductosAgregados = () => {
        return this.productsService.getProducts();
    };

};