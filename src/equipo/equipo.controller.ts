import { Controller, Get, Param, Query } from '@nestjs/common';
import { EquipoService } from './equipo.service';
import EquipoDTO from './dto/equipo.dto';
import AreaDTO from './dto/area.dto';
import Integrante from './models/integrante.model';

@Controller('equipo')
export class EquipoController {

  constructor(private readonly equipoService: EquipoService) {}

  @Get()
  getEquipo(): EquipoDTO | undefined {
    return this.equipoService.getEquipo();
  }

  @Get('areas')
  getAreas(): AreaDTO | undefined {
    return this.equipoService.getAreas();
  };

  @Get('integrantes')
  getIntegrantes(@Query('area') area?: string): Integrante[] | void { 
    return this.equipoService.getIntegrantes(area);
  }

  @Get('integrantes/:rut')
  getByRut(@Param('rut') rut: string): Integrante | void {
    return this.equipoService.getByRut(rut);
  }

}
