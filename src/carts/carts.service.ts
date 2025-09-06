import { HttpException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import CartDto from './dtos/cart.dto';

@Injectable()
export class CartsService {

  private carts: CartDto[] = [];

  constructor() {
    this.carts.push(new CartDto(this.generarId()))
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

  getCarts = (): CartDto[] => {
    try {
      return this.carts;
    } catch (error) {
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

  getCartById = (id: number): CartDto => {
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
      const newCart = new CartDto(this.generarId());
      this.carts.push(newCart);
      return newCart;
    } catch (error) {
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

  deleteCart = (id: number): CartDto[] => {
    try {
      const cart = this.getCartById(id);
      const cartsFiltered = this.carts.filter(cart => cart.id !== id);
      return cartsFiltered;
    } catch (error) {
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

}
