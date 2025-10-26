import {
  BadRequestException,
  ConflictException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CartsService } from 'src/carts/carts.service';
import CartDto from './../carts/dtos/cart.dto';
import { ProductsService } from 'src/products/products.service';
import ProductToCart from './dtos/productToCart.dto';
import UpdateProductDto from 'src/products/dtos/updateProduct.dto';
import { OrdersService } from 'src/orders/orders.service';
import { CreateOrderDto } from 'src/orders/dtos/create-order.dto';

@Injectable()
export class PurchasesService {
  constructor(
    private readonly productsService: ProductsService,
    private readonly cartsService: CartsService,
    private readonly ordersService: OrdersService,
  ) {}

  addProductToCart = (pid: string, cid: string): CartDto => {
    try {
      const product = this.productsService.getProductById(pid);
      if (product.available === false)
        throw new ConflictException(
          'El producto no se encuentra disponible para la venta.',
        );
      const cart = this.cartsService.getCartById(cid);
      const newProduct = new ProductToCart(
        product.id,
        product.name,
        product.descripction,
        product.category,
        product.price,
        product.state,
      );
      const productFounded = cart.products.find(
        (product) => product.id === pid,
      );
      if (productFounded) {
        if (productFounded.quantity === product.quantity)
          throw new BadRequestException(
            'llegaste el maximo de stock disponible..',
          );
        productFounded.quantity++;
      } else {
        cart.products.push(newProduct);
      }
      const cartTotal = cart.products.reduce((acc, product) => {
        return acc + product.price * product.quantity;
      }, 0);
      cart.total = cartTotal;
      return cart;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  deleteProductFromCart = (cid: string, pid: string): CartDto => {
    try {
      let cart = this.cartsService.getCartById(cid);
      this.productsService.getProductById(pid);
      const productFounded = cart.products.find(
        (product) => product.id === pid,
      );
      if (!productFounded)
        throw new NotFoundException('Ese producto no existe en el carrito..');
      if (productFounded.quantity === 1) {
        const productFilteres = cart.products.filter(
          (product) => product.id !== pid,
        );
        cart.products = productFilteres;
      } else {
        productFounded.quantity--;
      }
      const cartTotal = cart.products.reduce((acc, product) => {
        return acc + product.price * product.quantity;
      }, 0);
      cart.total = cartTotal;
      return cart;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  completePurchase = (cid: string): CartDto => {
    try {
      let cart = this.cartsService.getCartById(cid);
      cart.products.forEach((product) => {
        let productInfo = this.productsService.getProductById(product.id);
        if (
          productInfo.available === false ||
          productInfo.quantity < product.quantity
        )
          throw new ConflictException(
            `El producto con id: ${product.id}, no se encuentra disponible para la venta o no tiene stock suficiente.`,
          );
        let data: UpdateProductDto = new UpdateProductDto();
        data.quantity = productInfo.quantity - product.quantity;
        this.productsService.updateProduct(product.id, data);
        if (productInfo.quantity === 0) {
          productInfo.available = !productInfo.available;
        }
      });
      const productsInCart = cart.products.map((product) => ({ ...product }));
      const createOrder: CreateOrderDto = new CreateOrderDto(
        cart.id,
        productsInCart,
        cart.total,
      );
      const newOrder = this.ordersService.createOrder(createOrder);
      this.cartsService.cleanCart(cid);
      return newOrder;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };
}
