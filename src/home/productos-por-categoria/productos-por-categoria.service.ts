import { Injectable } from '@nestjs/common';
import { ProductsService } from 'src/products/products.service';

@Injectable()
export class ProductosPorCategoriaService {

    constructor( private readonly productsService: ProductsService ) {};

    productosPorCategoria = () => {
        return this.productsService.getProducts();
    };

};