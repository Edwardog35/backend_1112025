import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `<div style="display: flex; flex-direction: column; justify-content: center; align-items: center;">
              <h1>Proyecto backend grupo 4</h1>
              <div style="display: flex; justify-content: center; align-items: center; gap: 4px;">
                <a href="http://localhost:3000/equipo" target="_blank"><button>equipo</button></a>
                <a href="http://localhost:3000/equipo/areas" target="_blank"><button>areas</button></a>
                <a href="http://localhost:3000/equipo/integrantes" target="_blank"><button>integrantes</button></a>
                <a href="http://localhost:3000/ecommerce" target="_blank"><button>ecommerce</button></a>
                <a href="http://localhost:3000/docs" target="_blank"><button>docs</button></a>
              </div>
            </div>`;
  }
};