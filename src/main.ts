import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const PORT = process.env.PORT ?? 3000;
  const HOST = process.env.HOST ?? "localhost";
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('API Ejercicios')
    .setDescription('Esta api es de un ejercicio en clases..')
    .setVersion('1.0')
    .addTag('ejercicio')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);


  await app.listen(PORT);
  console.log(`Escuchando en http://${HOST}:${PORT}`);
}
bootstrap();
