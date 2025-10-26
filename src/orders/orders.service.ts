import {
  HttpException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { OrderDto } from './dtos/order-dto';
import { CreateOrderDto } from './dtos/create-order.dto';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class OrdersService {
  private orders: OrderDto[] = [];

  constructor(private readonly usersService: UsersService) {}

  getOrders = (cid?: string, uid?: string, pid?: string): OrderDto[] => {
    try {
      const user = uid && this.usersService.getUserById(uid);
      const userModify = { ...user };
      const orders =
        cid && uid && pid
          ? this.orders.filter(
              (order) =>
                order.cartId === cid &&
                order.cartId === userModify?.cart?.id &&
                order.products.some((product) => product.id === pid),
            )
          : cid && uid
            ? this.orders.filter(
                (order) =>
                  order.cartId === cid && order.cartId === userModify?.cart?.id,
              )
            : cid && pid
              ? this.orders.filter(
                  (order) =>
                    order.cartId === cid &&
                    order.products.some((product) => product.id === pid),
                )
              : uid && pid
                ? this.orders.filter(
                    (order) =>
                      order.cartId === userModify?.cart?.id &&
                      order.products.some((product) => product.id === pid),
                  )
                : cid
                  ? this.orders.filter((order) => order.cartId === cid)
                  : uid
                    ? this.orders.filter(
                        (order) => order.cartId === userModify?.cart?.id,
                      )
                    : pid
                      ? this.orders.filter((order) =>
                          order.products.some((product) => product.id === pid),
                        )
                      : this.orders;
      return orders;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  getOrderById = (oid: string) => {
    try {
      const order = this.orders.filter((order) => order.id === oid);
      return order;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  createOrder = (createOrderDto: CreateOrderDto): OrderDto => {
    try {
      const newOrder: OrderDto = new OrderDto(
        createOrderDto.cartId,
        createOrderDto.products,
        createOrderDto.total,
      );
      this.orders.push(newOrder);
      return newOrder;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };
}
