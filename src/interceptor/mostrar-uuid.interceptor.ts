import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class MostrarUuidInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const res = context.switchToHttp().getResponse();
    console.log("Interceptor:");
    console.log(`requestId: ${req.requestId}`);
    return next.handle().pipe(
      map((value) => {
        console.log("Despues de la respuesta del controlador:");
        console.log("requestId:", req.requestId);
        console.log("metodo Http:", req.method);
        console.log("Path:", `http://${req.headers.host}${req.originalUrl}`);
        if(req.body) {
          console.log("Body:", req.body);
        }
        res.header("x-request-id", `${req.requestId}`);
        return value;
      })
    );
  }
}
