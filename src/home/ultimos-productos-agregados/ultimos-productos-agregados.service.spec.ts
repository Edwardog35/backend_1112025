import { Test, TestingModule } from '@nestjs/testing';
import { UltimosProductosAgregadosService } from './ultimos-productos-agregados.service';

describe('UltimosProductosAgregadosService', () => {
  let service: UltimosProductosAgregadosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UltimosProductosAgregadosService],
    }).compile();

    service = module.get<UltimosProductosAgregadosService>(UltimosProductosAgregadosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
