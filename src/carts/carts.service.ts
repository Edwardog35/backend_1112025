import { HttpException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import Cart from './models/cart.model';

@Injectable()
export class CartsService {

  private carts: Cart[] = [];

  constructor() {
    this.carts.push(new Cart(this.generarId()))
  };

  private generarId = (): number => {
    let idMayor = 0;
    this.carts.forEach(item => {
        if (item.id > idMayor) {
          idMayor = item.id;
        }
    });
    return idMayor + 1;
  };

  getCarts = (): Cart[] => {
    try {
      return this.carts;
    } catch (error) {
      if(error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

  getCartById = (id: number): Cart => {
    try {
      const cart = this.carts.find(cart => cart.id === id);
      if(!cart) throw new NotFoundException("Ese carrito no existe..");
      return cart;
    } catch (error) {
      if(error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

  createCart = (): Cart => {
    try {
      const newCart = new Cart(this.generarId());
      this.carts.push(newCart);
      return newCart;
    } catch (error) {
      if(error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

  deleteCart = (id: number): Cart[] => {
    try {
      const cart = this.getCartById(id);
      if(!cart) throw new NotFoundException("Ese carrito no existe..");
      const cartsFiltered = this.carts.filter(cart => cart.id !== id);
      return cartsFiltered;
    } catch (error) {
      if(error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

}
