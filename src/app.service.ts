import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `<div style="display: flex; flex-direction: column; justify-content: center; align-items: center;">
              <h1>Proyecto backend grupo 4</h1>
              <div style="display: flex; justify-content: center; align-items: center; gap: 4px;">
                <a href="http://localhost:3000/api/ecommerce" target="_blank"><button>Ecommerce</button></a>
                <a href="http://localhost:3000/api/equipo" target="_blank"><button>Equipo</button></a>
                <a href="http://localhost:3000/api/users" target="_blank"><button>Users</button></a>
                <a href="http://localhost:3000/api/products" target="_blank"><button>Products</button></a>
                <a href="http://localhost:3000/api/carts" target="_blank"><button>Carts</button></a>
                <a href="http://localhost:3000/api/purchases" target="_blank"><button>Purchases</button></a>
                <a href="http://localhost:3000/api/admin" target="_blank"><button>Admin</button></a>
                <a href="http://localhost:3000/api/home" target="_blank"><button>Home</button></a>
                <a href="http://localhost:3000/api/docs" target="_blank"><button>Docs</button></a>
              </div>
            </div>`;
  }
}
