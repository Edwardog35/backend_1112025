import { HttpException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import CartDto from './dtos/cart.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CartsService {

  private carts: CartDto[] = [];

  constructor() {
    this.carts.push(new CartDto(uuidv4()))
  };

  getCarts = (): CartDto[] => {
    try {
      return this.carts;
    } catch (error) {
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

  getCartById = (id: string): CartDto => {
    try {
      const cart = this.carts.find(cart => cart.id === id);
      if(!cart) throw new NotFoundException("Ese carrito no existe..");
      return cart;
    } catch (error) {
      if(error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

  createCart = (): CartDto => {
    try {
      const newCart = new CartDto(uuidv4());
      this.carts.push(newCart);
      return newCart;
    } catch (error) {
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

  deleteCart = (id: string): CartDto[] => {
    try {
      const cart = this.getCartById(id);
      const cartsFiltered = this.carts.filter(cart => cart.id !== id);
      return cartsFiltered;
    } catch (error) {
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

}
