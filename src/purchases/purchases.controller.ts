import { Controller, Delete, Param, Post } from '@nestjs/common';
import { PurchasesService } from './purchases.service';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import CartDto from 'src/carts/dtos/cart.dto';

@ApiTags('Documentación Purchases:')
@Controller('purchases')
export class PurchasesController {
  constructor(private readonly purchasesService: PurchasesService) {}

  @Post('add/:pid/:cid')
  @ApiResponse({
    status: 201,
    description: 'Producto agregado al carrito por el id..',
    type: CartDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Ese producto o carrito no existe..',
  })
  @ApiResponse({
    status: 409,
    description: 'Ese producto no esta disponible..',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'pid', description: 'id del producto' })
  @ApiParam({ name: 'cid', description: 'id del carrito' })
  @ApiOperation({
    summary: 'Agrega un producto al carrito',
    description:
      'Agrega un producto especifico por el id,  a un carrito especifico por el id',
  })
  addProductToCart(
    @Param('pid') pid: string,
    @Param('cid') cid: string,
  ): CartDto {
    return this.purchasesService.addProductToCart(pid, cid);
  }

  @Delete('delete/:cid/:pid')
  @ApiResponse({
    status: 200,
    description: 'Producto rebajado del carrito..',
    type: CartDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Ese carrito o producto no existe..',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'cid', description: 'id del carrito' })
  @ApiParam({ name: 'pid', description: 'id del producto' })
  @ApiOperation({
    summary: 'Elimina un producto del carrito',
    description:
      'Elimina o rebaja en 1 la cantidad de un producto especifico por el id, en un  un producto especifico por el id,  a un carrito especifico por el id',
  })
  deleteProductFromCart(
    @Param('cid') cid: string,
    @Param('pid') pid: string,
  ): CartDto {
    return this.purchasesService.deleteProductFromCart(cid, pid);
  }

  @Post('completed/:cid')
  @ApiResponse({
    status: 201,
    description: 'Compra realizada con exito..',
    type: CartDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Ese carrito no existe..',
  })
  @ApiResponse({
    status: 409,
    description:
      'Ese producto no esta disponible o no tiene stock suficiente..',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'cid', description: 'id del carrito' })
  @ApiOperation({
    summary: 'Realiza la compra del carrito',
    description:
      'Realiza la compra del carrito y envia los producos comprados al registro de compras',
  })
  completePurchase(@Param('cid') cid: string): CartDto {
    return this.purchasesService.completePurchase(cid);
  }
}
