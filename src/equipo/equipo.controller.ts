import { Controller, Get, Param, Query } from '@nestjs/common';
import { EquipoService } from './equipo.service';
import EquipoDTO from './dto/equipo.dto';
import AreaDTO from './dto/area.dto';
import Integrante from './models/integrante.model';
import { ApiResponse } from '@nestjs/swagger';

@Controller('equipo')
export class EquipoController {

  constructor(private readonly equipoService: EquipoService) {}

  @ApiResponse({ status: 200, description: "Obtiene el equipo" })
  @Get()
  getEquipo(): EquipoDTO | undefined {
    return this.equipoService.getEquipo();
  }

  @ApiResponse({ status: 200, description: "Obtiene las Areas" })
  @Get('areas')
  getAreas(): AreaDTO | undefined {
    return this.equipoService.getAreas();
  };

  @ApiResponse({ status: 200, description: "Obtiene el equipo" })
  @ApiResponse({ status: 404, description: "Esa area no existe" })
  @Get('integrantes')
  getIntegrantes(@Query('area') area?: string): Integrante[] | void { 
    return this.equipoService.getIntegrantes(area);
  }

  @ApiResponse({ status: 200, description: "Obtiene el detalle de un integrante" })
  @ApiResponse({ status: 404, description: "El integrante con ese rut no existe" })
  @Get('integrantes/:rut')
  getByRut(@Param('rut') rut: string): Integrante | void {
    return this.equipoService.getByRut(rut);
  }

}
