import { Test, TestingModule } from '@nestjs/testing';
import { ProductosPorCategoriaService } from './productos-por-categoria.service';

describe('ProductosPorCategoriaService', () => {
  let service: ProductosPorCategoriaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductosPorCategoriaService],
    }).compile();

    service = module.get<ProductosPorCategoriaService>(ProductosPorCategoriaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
