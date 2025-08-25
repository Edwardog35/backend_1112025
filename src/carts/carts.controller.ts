import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { CartsService } from './carts.service';
import Cart from './models/cart.model';
import { ApiResponse } from '@nestjs/swagger';

@Controller('carts')
export class CartsController {
    constructor(private readonly cartsService: CartsService){}

    @ApiResponse({ status: 200, description: "Todos los carritos.." })
    @Get()
    getCarts(): Cart[] {
        return this.cartsService.getCarts();
    }

    @ApiResponse({ status: 200, description: "Carrito obtenido por el id.." })
    @ApiResponse({ status: 404, description: "Ese carrito no existe.." })
    @Get(':id')
    getCartById(@Param('id') id: string): Cart {
        return this.cartsService.getCartById(+id);
    };


    @ApiResponse({ status: 200, description: "Carrito creado con exito.." })
    @Post()
    createCart(): Cart {
        return this.cartsService.createCart();
    };

    @ApiResponse({ status: 200, description: "Producto rebajado del carrito.." })
    @ApiResponse({ status: 404, description: "Ese carrito o producto no existe.." })
    @Delete(':cid/products/:pid')
    deleteProductFromCart(@Param('cid') cid: string, @Param('pid') pid: string) {
        return this.cartsService.deleteProductFromCart(+cid, +pid);
    };

    @ApiResponse({ status: 200, description: "Carrito eliminado por el id.." })
    @ApiResponse({ status: 404, description: "Ese carrito no existe.." })
    @Delete(':id')
    deleteCart(@Param('id') id: string) {
        return this.cartsService.deleteCart(+id);
    };
}
