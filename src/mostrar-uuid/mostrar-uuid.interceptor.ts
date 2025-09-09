import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { catchError, Observable, tap, throwError } from 'rxjs';

@Injectable()
export class MostrarUuidInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const { id } = req.params;
    console.log("Interceptor:")
    return next.handle()
    .pipe(
       tap((res) => {
        console.log("existe:", id);
      }),
      catchError((error) => {
        console.log("no existe:", id)
        return throwError(() => error);
      }),
      );
  }
}
