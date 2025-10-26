import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { UsersModule } from 'src/users/users.module';
import { OrderDao } from './dao/order.dao';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, OrderDao],
  exports: [OrdersService],
  imports: [UsersModule],
})
export class OrdersModule {}
