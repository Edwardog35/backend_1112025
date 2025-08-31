import { Test, TestingModule } from '@nestjs/testing';
import { ProductosDestacadosService } from './productos-destacados.service';

describe('ProductosDestacadosService', () => {
  let service: ProductosDestacadosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductosDestacadosService],
    }).compile();

    service = module.get<ProductosDestacadosService>(ProductosDestacadosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
