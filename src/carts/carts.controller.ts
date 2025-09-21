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

  @ApiResponse({
    status: 200,
    description: 'Todos los carritos..',
    type: CartDto,
  })
  @ApiOperation({
    summary: 'Muestra los carritos',
    description: 'Muestra todos los carritos creados',
  })
  @Get()
  getCarts(): CartDto[] {
    return this.cartsService.getCarts();
  }

  @ApiResponse({
    status: 200,
    description: 'Carrito obtenido por el id..',
    type: CartDto,
  })
  @ApiResponse({ status: 404, description: 'Ese carrito no existe..' })
  @ApiParam({ name: 'id', description: 'id del carrito' })
  @ApiOperation({
    summary: 'Muestra un carrito',
    description: 'Muestra el detalle de un carrito por el id',
  })
  @Get(':id')
  getCartById(@Param('id') id: string): CartDto {
    return this.cartsService.getCartById(id);
  }

  @ApiResponse({
    status: 200,
    description: 'Carrito creado con exito..',
    type: CartDto,
  })
  @ApiOperation({
    summary: 'Crea un carrito',
    description: 'Permite crear un carrito',
  })
  @Post()
  createCart(): CartDto {
    return this.cartsService.createCart();
  }

  @ApiResponse({
    status: 200,
    description: 'Carrito eliminado por el id..',
    type: CartDto,
  })
  @ApiResponse({ status: 404, description: 'Ese carrito no existe..' })
  @ApiParam({ name: 'id', description: 'id del carrito' })
  @ApiOperation({
    summary: 'Elimina un carrito',
    description: 'Permite eliminar un carrito por el id',
  })
  @Delete(':id')
  deleteCart(@Param('id') id: string): CartDto[] {
    return this.cartsService.deleteCart(id);
  }
}
