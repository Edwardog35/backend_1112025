import { Controller, Get, Param, Query } from '@nestjs/common';
import { EquipoService } from './equipo.service';

@Controller('equipo')
export class EquipoController {

  constructor(private readonly equipoService: EquipoService) {}

  @Get()
  getEquipo() {
    return this.equipoService.getEquipo();
  }

  @Get('areas')
  getAreas() {
    return this.equipoService.getAreas();
  };

  @Get('integrantes')
  getIntegrantes(@Query('area') area?: string) { 
    return this.equipoService.getIntegrantes(area);
  }

  @Get('integrantes/:rut')
  getByRut(@Param('rut') rut: string) {
    return this.equipoService.getByRut(rut);
  }

}
