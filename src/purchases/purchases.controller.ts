import { Controller, Delete, Param, Post } from '@nestjs/common';
import { PurchasesService } from './purchases.service';
import { ApiResponse } from '@nestjs/swagger';

@Controller('purchases')
export class PurchasesController {

    constructor( private readonly purchasesService: PurchasesService ) {};


    @ApiResponse({ status: 200, description: "Producto agregado al carrito por el id.." })
    @ApiResponse({ status: 404, description: "Ese producto o carrito no existe.." })
    @Post(':pid/:cid')
    addProductToCart(@Param('pid') pid: string, @Param('cid') cid: string) {
        return this.purchasesService.addProductToCart(+pid, +cid);
    }

    @ApiResponse({ status: 200, description: "Producto rebajado del carrito.." })
    @ApiResponse({ status: 404, description: "Ese carrito o producto no existe.." })
    @Delete(':cid/:pid')
    deleteProductFromCart(@Param('cid') cid: string, @Param('pid') pid: string) {
        return this.purchasesService.deleteProductFromCart(+cid, +pid);
    };

}
