import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `<div style="display: flex; flex-direction: column; justify-content: center; align-items: center;">
              <h1>Proyecto backend grupo 4</h1>
              <div style="display: flex; justify-content: center; align-items: center; gap: 4px;">
                <a href="/api/ecommerce" target="_blank"><button>Ecommerce</button></a>
                <a href="/api/equipo" target="_blank"><button>Equipo</button></a>
                <a href="/api/users" target="_blank"><button>Users</button></a>
                <a href="/api/products" target="_blank"><button>Products</button></a>
                <a href="/api/carts" target="_blank"><button>Carts</button></a>
                <a href="/api/purchases" target="_blank"><button>Purchases</button></a>
                <a href="/api/checkouts" target="_blank"><button>Checkouts</button></a>
                <a href="/api/home" target="_blank"><button>Home</button></a>
                <a href="/api/admin" target="_blank"><button>Admin</button></a>
                <a href="/api/docs" target="_blank"><button>Docs</button></a>
              </div>
            </div>`;
  }
}
