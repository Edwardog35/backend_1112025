import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class UuidMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    const { id } = req.params;
    console.log("Middleware:", id);
    next();
  }
}
