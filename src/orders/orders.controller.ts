import { Controller, Get, Param, Query } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrderDto } from './dtos/order-dto';
import { ApiOperation, ApiParam, ApiQuery, ApiResponse } from '@nestjs/swagger';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  @ApiResponse({
    status: 200,
    description: 'Todas las ordenes',
    type: OrderDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiQuery({
    name: 'cid',
    required: false,
    type: String,
    description: 'Id del carrito del usuario',
  })
  @ApiQuery({
    name: 'uid',
    required: false,
    type: String,
    description: 'Id del usuario',
  })
  @ApiQuery({
    name: 'pid',
    required: false,
    type: String,
    description: 'Id del producto',
  })
  @ApiOperation({
    summary: 'Muestra las ordenes',
    description:
      'Muestra las ordenes pudiendo filtrar por el id del carrito, usuario o producto',
  })
  getOrders(
    @Query('cid') cid?: string,
    @Query('uid') uid?: string,
    @Query('pid') pid?: string,
  ): OrderDto[] {
    return this.ordersService.getOrders(cid, uid, pid);
  }

  @Get('id')
  @ApiResponse({
    status: 200,
    description: 'Orden obtenida por el id',
    type: OrderDto,
  })
  @ApiResponse({ status: 404, description: 'Esa orden no existe' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id de la orden' })
  @ApiOperation({
    summary: 'Muestra una orden',
    description: 'Muestra el detalle de una orden por el id',
  })
  getOrderById(@Param('id') id: string) {
    return this.ordersService.getOrderById(id);
  };
}
