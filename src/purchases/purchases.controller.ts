import { Controller, Delete, Param, Post } from '@nestjs/common';
import { PurchasesService } from './purchases.service';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import CartDto from 'src/carts/dtos/cart.dto';
import ProductToCart from './dtos/productToCart.dto';

@ApiTags("Documentación Purchases:")
@Controller('purchases')
export class PurchasesController {

    constructor( private readonly purchasesService: PurchasesService ) {};


    @ApiResponse({ status: 201, description: "Producto agregado al carrito por el id..", type: CartDto })
    @ApiResponse({ status: 404, description: "Ese producto o carrito no existe.." })
    @ApiParam({ name: 'pid', description: "id del producto", example: 1 })
    @ApiParam({ name: 'cid', description: "id del carrito", example: 1 })
    @ApiOperation({ summary: "Agrega un producto al carrito", description: "Agrega un producto especifico por el id,  a un carrito especifico por el id" })
    @Post(':pid/:cid')
    addProductToCart(@Param('pid') pid: string, @Param('cid') cid: string): CartDto {
        return this.purchasesService.addProductToCart(+pid, +cid);
    }

    @ApiResponse({ status: 200, description: "Producto rebajado del carrito..", type: CartDto })
    @ApiResponse({ status: 404, description: "Ese carrito o producto no existe.." })
    @ApiParam({ name: 'cid', description: "id del carrito", example: 1 })
    @ApiParam({ name: 'pid', description: "id del producto", example: 1 })
    @ApiOperation({ summary: "Elimina un producto del carrito", description: "Elimina o rebaja en 1 la cantidad de un producto especifico por el id, en un  un producto especifico por el id,  a un carrito especifico por el id" })
    @Delete(':cid/:pid')
    deleteProductFromCart(@Param('cid') cid: string, @Param('pid') pid: string): CartDto {
        return this.purchasesService.deleteProductFromCart(+cid, +pid);
    };

}
