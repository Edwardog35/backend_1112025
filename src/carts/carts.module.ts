import { Module, forwardRef } from '@nestjs/common';
import { CartsController } from './carts.controller';
import { CartsService } from './carts.service';
import { ProductsModule } from 'src/products/products.module';

@Module({
  controllers: [CartsController],
  providers: [CartsService],
  imports: [forwardRef(() => ProductsModule)],
  exports: [CartsService],
})
export class CartsModule {}