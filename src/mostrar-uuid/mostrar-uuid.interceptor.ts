import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { catchError, Observable, tap, throwError } from 'rxjs';

@Injectable()
export class MostrarUuidInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const { id } = req.params;
    return next.handle()
    .pipe(
       tap((res) => {
        console.log("Interceptor:", id);
      }),
      catchError((error) => {
        console.log("Interceptor:", error.message);
        return throwError(() => error);
      }),
      );
  }
}
