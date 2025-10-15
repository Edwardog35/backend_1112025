import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  private readonly PORT: number;
  private readonly HOST: string;

  constructor(private readonly configService: ConfigService) {
    this.PORT = this.configService.get<number>('PORT') ?? 8080;
    this.HOST = this.configService.get<string>('HOST') ?? 'localhost';
  }

  getHello(): string {
    return `
<div style="display: flex; flex-direction: column; justify-content: center; align-items: center;">
  <h1>Proyecto backend grupo 4</h1>
  <div style="display: flex; justify-content: center; align-items: center; gap: 4px;">
    <a href="/api/Ecommerce"  target="_blank"><button>Ecommerce</button></a>
    <a href="/api/Equipo"     target="_blank"><button>Equipo</button></a>
    <a href="/api/Users"      target="_blank"><button>Users</button></a>
    <a href="/api/Products"   target="_blank"><button>Products</button></a>
    <a href="/api/Carts"      target="_blank"><button>Carts</button></a>
    <a href="/api/Purchases"  target="_blank"><button>Purchases</button></a>
    <a href="/api/Admin"      target="_blank"><button>Admin</button></a>
    <a href="/api/Home"       target="_blank"><button>Home</button></a>
    <a href="/api/Docs"       target="_blank"><button>Docs</button></a>
  </div>
</div>
`.trim();
  }
}
