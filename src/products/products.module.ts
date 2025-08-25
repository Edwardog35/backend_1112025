import { Module, forwardRef } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { CartsModule } from 'src/carts/carts.module';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
  imports: [forwardRef(() => CartsModule)],
  exports: [ProductsService],
})
export class ProductsModule {}
