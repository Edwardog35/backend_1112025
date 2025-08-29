import { Test, TestingModule } from '@nestjs/testing';
import { DestacadosService } from './destacados.service';

describe('DestacadosService', () => {
  let service: DestacadosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DestacadosService],
    }).compile();

    service = module.get<DestacadosService>(DestacadosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
