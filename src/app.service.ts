import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {

  private readonly PORT: number;
  private readonly HOST: string;

  constructor(private readonly configService: ConfigService) {
    this.PORT = this.configService.get<number>('PORT') || 8080;
    this.HOST = this.configService.get<string>('HOST') || 'localhost';
  }

  getHello(): string {
    return `<div style="display: flex; flex-direction: column; justify-content: center; align-items: center;">
              <h1>Proyecto backend grupo 4</h1>
              <div style="display: flex; justify-content: center; align-items: center; gap: 4px;">
                <a href="http://${this.HOST}:${this.PORT}/api/ecommerce" target="_blank"><button>Ecommerce</button></a>
                <a href="http://${this.HOST}:${this.PORT}/api/equipo" target="_blank"><button>Equipo</button></a>
                <a href="http://${this.HOST}:${this.PORT}/api/users" target="_blank"><button>Users</button></a>
                <a href="http://${this.HOST}:${this.PORT}/api/products" target="_blank"><button>Products</button></a>
                <a href="http://${this.HOST}:${this.PORT}/api/carts" target="_blank"><button>Carts</button></a>
                <a href="http://${this.HOST}:${this.PORT}/api/purchases" target="_blank"><button>Purchases</button></a>
                <a href="http://${this.HOST}:${this.PORT}/api/admin" target="_blank"><button>Admin</button></a>
                <a href="http://${this.HOST}:${this.PORT}/api/home" target="_blank"><button>Home</button></a>
                <a href=http://${this.HOST}:${this.PORT}/api/docs" target="_blank"><button>Docs</button></a>
              </div>
            </div>`;
  }
}
