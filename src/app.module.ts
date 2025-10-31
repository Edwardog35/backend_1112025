import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { CartsModule } from './carts/carts.module';
import { EquipoModule } from './equipo/equipo.module';
import { EcommerceModule } from './ecommerce/ecommerce.module';
import { PurchasesModule } from './purchases/purchases.module';
import { HomeModule } from './home/home.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UuidMiddleware } from './middleware/uuid.middleware';
import { DocsModule } from './docs/docs.module';
import { UsersModule } from './users/users.module';
import { AdminModule } from './admin/admin.module';
import { OrdersModule } from './orders/orders.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ProductsModule,
    CartsModule,
    EquipoModule,
    EcommerceModule,
    PurchasesModule,
    HomeModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.example']
    }),
    DocsModule,
    UsersModule,
    AdminModule,
    OrdersModule,
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return {
          type: 'mysql',
          host: configService.get<string>('DB_HOST'),
          port: Number(configService.get<string>('DB_PORT')),
          username: configService.get<string>('DB_USER'),
          password: configService.get<string>('DB_PASS'),
          database: configService.get<string>('DB_NAME')
        };
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(UuidMiddleware)
      .forRoutes('*');
  }
}
