import { Injectable, NotFoundException } from '@nestjs/common';
import Product from 'src/products/models/product.model';
import { ProductsService } from 'src/products/products.service';

@Injectable()
export class DestacadosService {
  constructor(private readonly productsService: ProductsService) {}

  getOutstandingProducts(outstanding: boolean): Product[] {
    const outstandingProducts = this.productsService.products.filter(
      (product: Product) => product.outstanding === outstanding,
    );
    if(!outstandingProducts) {
        throw new NotFoundException('No hay productos destacados')
    }
    return outstandingProducts;
  }
}
