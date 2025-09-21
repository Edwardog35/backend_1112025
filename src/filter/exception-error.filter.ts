import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';

@Catch()
export class ExceptionErrorFilter<T> implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const req = http.getRequest();
    const res = http.getResponse();

    console.log('Filters:');
    console.log('requestId:', req.requestId);
    console.log('Status Code:', exception.getStatus());
    console.log('Message:', exception.message);
    console.log('Fecha:', new Date());

    res.status(exception.getStatus()).send({
      statusCode: exception.getStatus(),
      message: 'Ha ocurrido un error',
      path: req.url,
    });
  }
}
