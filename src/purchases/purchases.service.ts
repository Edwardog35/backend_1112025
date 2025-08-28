import { BadRequestException, HttpException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CartsService } from 'src/carts/carts.service';
import Cart from 'src/carts/models/cart.model';
import { ProductsService } from 'src/products/products.service';
import ProductToCart from './dtos/productToCart.dto';

@Injectable()
export class PurchasesService {
    
    constructor( 
        private readonly productsService: ProductsService,
        private readonly cartService: CartsService
    ) {};

    addProductToCart = (pid: number, cid: number): Cart => {
        try {
            const product = this.productsService.getProductById(pid);
            if(!product) throw new NotFoundException("Ese producto no existe..");
            const cart = this.cartService.getCartById(cid);
            if(!cart) throw new NotFoundException("Ese carrito no existe..");
            const newProduct = new ProductToCart( product.id, product.name, product.descripction, product.category, product.price );
            const productFounded = cart.products.find(product => product.id === pid);
            if(productFounded) {
                if(productFounded.quantity === product.quantity) throw new BadRequestException("llegaste el maximo de stock disponible..");
                productFounded.quantity++
            } else {
                cart.products.push(newProduct);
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
    }

    deleteProductFromCart = (cid: number, pid: number) => {
        try {
            let cart = this.cartService.getCartById(cid);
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

}
