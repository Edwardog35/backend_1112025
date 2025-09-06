import { BadRequestException, HttpException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CartsService } from 'src/carts/carts.service';
import CartDto from './../carts/dtos/cart.dto';
import { ProductsService } from 'src/products/products.service';
import ProductToCart from './dtos/productToCart.dto';

@Injectable()
export class PurchasesService {
    
    constructor( 
        private readonly productsService: ProductsService,
        private readonly cartService: CartsService
    ) {};

    addProductToCart = (pid: number, cid: number): CartDto => {
        try {
            const product = this.productsService.getProductById(pid);
            const cart = this.cartService.getCartById(cid);
            const newProduct = new ProductToCart( product.id, product.name, product.descripction, product.category, product.price, product.state );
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

    deleteProductFromCart = (cid: number, pid: number): CartDto => {
        try {
            let cart = this.cartService.getCartById(cid);
            this.productsService.getProductById(pid);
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
