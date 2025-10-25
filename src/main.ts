import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ProductsModule } from './products/products.module';
import { CartsModule } from './carts/carts.module';
import { EquipoModule } from './equipo/equipo.module';
import { PurchasesModule } from './purchases/purchases.module';
import { EcommerceModule } from './ecommerce/ecommerce.module';
import { HomeModule } from './home/home.module';
import { ValidationPipe } from '@nestjs/common';
import { MostrarUuidInterceptor } from './interceptor/mostrar-uuid.interceptor';
import { ConfigService } from '@nestjs/config';
import { ExceptionErrorFilter } from './filter/exception-error.filter';
import pkg from 'package.json';
import { DocsModule } from './docs/docs.module';
import { UsersModule } from './users/users.module';
import { AdminModule } from './admin/admin.module';
import { CheckoutsModule } from './checkouts/checkouts.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // env
  const configService = app.get(ConfigService);
  // Variables
  const PORT: number = Number(configService.get<number>('PORT') || 8080);
  const HOST: string = String(configService.get<string>('HOST') || 'localhost');
  const AMBIENTE: string = String(
    configService.get<string>('AMBIENTE') || 'Local',
  );
  // Interceptors
  app.useGlobalInterceptors(new MostrarUuidInterceptor());
  // Filters
  app.useGlobalFilters(new ExceptionErrorFilter());
  // Pipes
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
  );
  // Cors
  app.enableCors();
  // Modulos
  const modulos = [
    { name: 'Products', include: [ProductsModule] },
    { name: 'Carts', include: [CartsModule] },
    { name: 'Checkouts', include: [CheckoutsModule] },
    { name: 'Equipo', include: [EquipoModule] },
    { name: 'Purchases', include: [PurchasesModule] },
    { name: 'Ecommerce', include: [EcommerceModule] },
    { name: 'Users', include: [UsersModule] },
    { name: 'Admin', include: [AdminModule] },
    { name: 'Home', include: [HomeModule] },
    { name: 'Docs', include: [DocsModule] },
  ];
  // Swagger Config
  modulos.forEach(({ name, include }) => {
    const config = new DocumentBuilder()
      .setTitle(`${pkg?.name} - ${name} (${AMBIENTE})`)
      .setDescription(pkg?.description)
      .setVersion(pkg?.version)
      .setLicense(pkg?.license, pkg?.url)
      .setContact(pkg?.author?.name, pkg?.author?.url, pkg?.author?.email)
      .build();
    const document = SwaggerModule.createDocument(app, config, { include });
    SwaggerModule.setup(`api/${name}`, app, document);
  });
  // Listen
  await app.listen(PORT);
  console.log(`Escuchando en http://${HOST}:${PORT}`);
}
bootstrap();
