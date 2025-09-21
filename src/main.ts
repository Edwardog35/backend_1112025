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
import { Modulo } from './enum/modulo.enum';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // env
  const configService = app.get(ConfigService);
  // Variables
  const PORT: number = configService.get<number>('PORT') || 8080;
  const HOST: string = configService.get<string>('HOST') || '127.0.0.1';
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
  // Swagger Config
  const modulos = [
    { name: Modulo.products, include: [ProductsModule] },
    { name: Modulo.carts, include: [CartsModule] },
    { name: Modulo.equipo, include: [EquipoModule] },
    { name: Modulo.purchases, include: [PurchasesModule] },
    { name: Modulo.ecommerce, include: [EcommerceModule] },
    { name: Modulo.home, include: [HomeModule] },
  ];
  modulos.forEach(({ name, include }) => {
    const config = new DocumentBuilder()
      .setTitle(`${pkg.name} - Módulo: ${name}`)
      .setDescription(pkg.description)
      .setVersion(pkg.version)
      .setLicense(pkg.license, pkg.url)
      .setContact(pkg.author.name, pkg.author.url, pkg.author.email)
      .build();
  const document = SwaggerModule.createDocument(app, config, { include });
  SwaggerModule.setup(`docs/${name}`, app, document);
});
  // Listen
  await app.listen(PORT);
  console.log(`Escuchando en http://${HOST}:${PORT}`);
}
bootstrap();
