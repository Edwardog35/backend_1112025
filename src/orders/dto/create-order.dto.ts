import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, IsString } from 'class-validator';

export class CreateOrderDto {
  @ApiProperty({ description: 'id del carrito' })
  @IsString({ message: 'el id es un string' })
  cartId: string;

  @ApiProperty({ description: 'id del carrito' })
  @IsArray({ message: 'es un array de productos' })
  products: any[];

  @ApiProperty({ description: 'total de la orden' })
  @IsNumber({ allowNaN: false }, { message: 'el total es un numero' })
  total: number;

  constructor(cartId: string, products: any[], total: number) {
    this.cartId = cartId;
    this.products = products;
    this.total = total;
  }
}
