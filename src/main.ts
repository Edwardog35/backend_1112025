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
import pkg from '../package.json'; // <— ruta relativa correcta

import { DocsModule } from './docs/docs.module';
import { UsersModule } from './users/users.module';
import { AdminModule } from './admin/admin.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // env
  const configService = app.get(ConfigService);

  // Variables (un solo puerto para todo)
  const PORT = Number(configService.get('PORT')) || 3000;
  const HOST = configService.get<string>('HOST') || '0.0.0.0';
  const AMBIENTE = configService.get<string>('AMBIENTE') || 'Local';

  // Interceptors / Filters / Pipes
  app.useGlobalInterceptors(new MostrarUuidInterceptor());
  app.useGlobalFilters(new ExceptionErrorFilter());
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));
  app.enableCors();

  // Módulos para Swagger
  const modulos = [
    { name: 'Products', include: [ProductsModule] },
    { name: 'Carts', include: [CartsModule] },
    { name: 'Equipo', include: [EquipoModule] },
    { name: 'Purchases', include: [PurchasesModule] },
    { name: 'Ecommerce', include: [EcommerceModule] },
    { name: 'Users', include: [UsersModule] },
    { name: 'Admin', include: [AdminModule] },
    { name: 'Home', include: [HomeModule] },
    { name: 'Docs', include: [DocsModule] },
  ];

  // Fallbacks seguros para package.json
  const author: any = (pkg as any).author || {};
  const authorName = author.name || String((pkg as any).author || 'N/A');
  const authorUrl = author.url || undefined;
  const authorEmail = author.email || undefined;

  // Swagger
  modulos.forEach(({ name, include }) => {
    const config = new DocumentBuilder()
      .setTitle(`${(pkg as any).name} - ${name} (${AMBIENTE})`)
      .setDescription((pkg as any).description || '')
      .setVersion((pkg as any).version || '0.0.0')
      .setLicense((pkg as any).license || 'UNLICENSED', (pkg as any).url || undefined)
      .setContact(authorName, authorUrl, authorEmail)
      .build();
    const document = SwaggerModule.createDocument(app, config, { include });
    SwaggerModule.setup(`api/${name}`, app, document);
  });

  // Listen (consistente)
  await app.listen(PORT, HOST);
}
bootstrap();
