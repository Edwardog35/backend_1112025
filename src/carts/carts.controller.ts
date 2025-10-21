import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseFilters,
} from '@nestjs/common';
import { CartsService } from './carts.service';
import CartDto from './dtos/cart.dto';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ExceptionErrorFilter } from 'src/filter/exception-error.filter';

@UseFilters(new ExceptionErrorFilter())
@ApiTags('Documentación Carrito:')
@Controller('carts')
export class CartsController {
  constructor(private readonly cartsService: CartsService) {}

  @Get()
  @ApiResponse({
    status: 200,
    description: 'Todos los carritos..',
    type: CartDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Muestra los carritos',
    description: 'Muestra todos los carritos creados',
  })
  getCarts(): CartDto[] {
    return this.cartsService.getCarts();
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Carrito obtenido por el id..',
    type: CartDto,
  })
  @ApiResponse({ status: 404, description: 'Ese carrito no existe..' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id del carrito' })
  @ApiOperation({
    summary: 'Muestra un carrito',
    description: 'Muestra el detalle de un carrito por el id',
  })
  getCartById(@Param('id') id: string): CartDto {
    return this.cartsService.getCartById(id);
  }

  @Post()
  @ApiResponse({
    status: 200,
    description: 'Carrito creado con exito..',
    type: CartDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Crea un carrito',
    description: 'Permite crear un carrito',
  })
  createCart(): CartDto {
    return this.cartsService.createCart();
  }

  @Delete(':id')
  @ApiResponse({
    status: 200,
    description: 'Carrito eliminado por el id..',
    type: CartDto,
  })
  @ApiResponse({ status: 404, description: 'Ese carrito no existe..' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id del carrito' })
  @ApiOperation({
    summary: 'Elimina un carrito',
    description: 'Permite eliminar un carrito por el id',
  })
  deleteCart(@Param('id') id: string): CartDto[] {
    return this.cartsService.deleteCart(id);
  }

  @Delete('clean/:id')
  @ApiResponse({
    status: 201,
    description: 'Carrito limpiado con exito..',
    type: CartDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Ese carrito no existe..',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id del carrito' })
  @ApiOperation({
    summary: 'Limpia el carrito',
    description:
      'Limpia el carrito, rebaja los productos del mismo y deja el total en 0',
  })
  cleanCart(@Param('id') id: string) {
    return this.cartsService.cleanCart(id);
  }

  @Post(':id')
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
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id del carrito' })
  @ApiOperation({
    summary: 'Realiza la compra del carrito',
    description:
      'Realiza la compra del carrito y envia los producos comprados al registro de compras',
  })
  completePurchase(@Param('id') id: string): CartDto {
    return this.cartsService.completePurchase(id);
  }
}
