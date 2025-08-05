import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  getProducts = (filter?: string) => {
    try {
      if (filter)
        return `Todos los productos obtenidos por el filter: ${filter}`;
      return 'Todos los productos';
    } catch (error) {
      console.log(error.message);
    }
  }
  getProductById = (id: number) => {
    try {
      return `producto obtenido por id: ${id}`;
    } catch (error) {
      console.log(error.message);
    }
  }

  addProductToCart = (id: number) => {
    try {
      return `Producto con id: ${id} fue agregado al carrito`;
    } catch (error) {
      console.log(error.message);
    }
  }
}
