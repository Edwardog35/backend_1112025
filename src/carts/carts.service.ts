import { HttpException, Injectable, InternalServerErrorException, NotFoundException, Inject, forwardRef } from '@nestjs/common';
import Cart from './models/cart.model';
import { ProductsService } from 'src/products/products.service';

@Injectable()
export class CartsService {

  private carts: Cart[] = [];

  constructor(
    @Inject(forwardRef(() => ProductsService))
    private readonly productsService: ProductsService
  ) {};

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

  deleteProductFromCart = (cid: number, pid: number) => {
    try {
      let cart = this.getCartById(cid);
      if(!cart) throw new NotFoundException("Ese carrito no existe..");
      const product = this.productsService.getProductById(pid);
      if(!product) throw new NotFoundException("Ese producto no existe..");
      const productFounded = cart.products.find(product => product.id === pid);
      if(!productFounded) throw new NotFoundException("Ese producto no existe en el carrito..");
      if(productFounded.quantity === 1) {
        const productFilteres = cart.products.filter(product => product.id !== pid);
        cart.products = productFilteres;
      } else {
        productFounded.quantity--;
      }
      const cartTotal = cart.products.reduce((acc, product) => {
        return acc + (product.price * product.quantity);
      }, 0);
      cart.total = cartTotal;
      return cart;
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
