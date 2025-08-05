import { Test, TestingModule } from '@nestjs/testing';
import { IntegrantesController } from './integrantes.controller';

describe('IntegrantesController', () => {
  let controller: IntegrantesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IntegrantesController],
    }).compile();

    controller = module.get<IntegrantesController>(IntegrantesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
