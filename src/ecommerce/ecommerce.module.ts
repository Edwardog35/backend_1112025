import { Module } from '@nestjs/common';
import { EcommerceService } from './ecommerce.service';
import { EcommerceController } from './ecommerce.controller';

@Module({
  providers: [EcommerceService],
  controllers: [EcommerceController],
})
export class EcommerceModule {}
