import { Controller, Get, Param, Query } from '@nestjs/common';
import { EquipoService } from './equipo.service';
import EquipoDTO from './dtos/equipo.dto';
import AreaDTO from './dtos/area.dto';
import Integrante from './models/integrante.model';
import { ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags("Documentación Equipo:")
@Controller('equipo')
export class EquipoController {

  constructor(private readonly equipoService: EquipoService) {}

  @ApiResponse({ status: 200, description: "Obtiene el equipo" })
  @ApiOperation({ summary: "Muestra al equipo", description: "Muestra la informacion del equipo con sus grupos e integrantes" })
  @Get()
  getEquipo(): EquipoDTO {
    return this.equipoService.getEquipo();
  }

  @ApiResponse({ status: 200, description: "Obtiene las Areas" })
  @ApiOperation({ summary: "Muestra las areas", description: "Muestra cada area con sus respectivos integrantes" })
  @Get('areas')
  getAreas(): AreaDTO {
    return this.equipoService.getAreas();
  };

  @ApiResponse({ status: 200, description: "Obtiene el equipo" })
  @ApiResponse({ status: 404, description: "Esa area no existe" })
  @ApiQuery({ name: 'area', description: "Area que se va a buscar", example: "backend" })
  @ApiOperation({ summary: "Muestra todos integrantes", description: "Muestra los integrantes y permite filtrar por areas" })
  @Get('integrantes')
  getIntegrantes(@Query('area') area?: string): Integrante[] { 
    return this.equipoService.getIntegrantes(area);
  }

  @ApiResponse({ status: 200, description: "Obtiene el detalle de un integrante" })
  @ApiResponse({ status: 404, description: "El integrante con ese rut no existe" })
  @ApiParam({ name: 'rut', description: "Rut del integrante", example: "15070503-7" })
  @ApiOperation({ summary: "Muestra un integrante", description: "Muestra el detalle de un integrante por el id" })
  @Get('integrantes/:rut')
  getByRut(@Param('rut') rut: string): Integrante {
    return this.equipoService.getByRut(rut);
  }

}
