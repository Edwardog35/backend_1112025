import { Injectable } from '@nestjs/common';

@Injectable()
export class CartsService {
  getCart = () => {
    try {
      return 'Todos los productos del carrito';
    } catch (error) {
      console.log(error.message);
    }
  };
}
