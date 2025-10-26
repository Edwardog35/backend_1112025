import { ApiProperty } from '@nestjs/swagger';
import { randomUUID } from 'crypto';

export class OrderDto {
  @ApiProperty({ description: 'Id de la orden' })
  id: string;

  @ApiProperty({ description: 'Id del carrito' })
  cartId: string;

  @ApiProperty({ description: 'productos de la orden' })
  products: any[];

  @ApiProperty({ description: 'total de la orden' })
  total: number;

  @ApiProperty({ description: 'fecha de creacion de la orden' })
  createdAt: Date;

  constructor(cartId: string, products: any[], total: number) {
    this.id = randomUUID();
    this.cartId = cartId;
    this.products = products;
    this.total = total;
    this.createdAt = new Date();
  }
}
