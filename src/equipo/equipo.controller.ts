import { Controller, Get, Param, Query } from '@nestjs/common';
import { EquipoService } from './equipo.service';
import EquipoDTO from './dtos/equipo.dto';
import AreaDTO from './dtos/area.dto';
import IntegranteDto from './dtos/integrante.dto';
import {
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Area } from './enums/area.enum';
import { Rut } from './enums/rut.enum';

@ApiTags('Documentación Equipo:')
@Controller('equipo')
export class EquipoController {
  constructor(private readonly equipoService: EquipoService) {}

  @Get()
  @ApiResponse({
    status: 200,
    description: 'Obtiene el equipo',
    type: EquipoDTO,
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Muestra al equipo',
    description:
      'Muestra la informacion del equipo con sus grupos e integrantes',
  })
  getEquipo(): EquipoDTO {
    return this.equipoService.getEquipo();
  }

  @Get('areas')
  @ApiResponse({ status: 200, description: 'Obtiene las Areas', type: AreaDTO })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Muestra las areas',
    description: 'Muestra cada area con sus respectivos integrantes',
  })
  getAreas(): AreaDTO {
    return this.equipoService.getAreas();
  }

  @Get('integrantes')
  @ApiResponse({
    status: 200,
    description: 'Obtiene el equipo',
    type: IntegranteDto,
  })
  @ApiResponse({ status: 404, description: 'Esa area no existe' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiQuery({
    name: 'liderEquipo',
    required: false,
    description: 'coloca el lider de equipo en valor true para buscarlo',
    enum: ['true', 'false'],
  })
  @ApiQuery({
    name: 'liderArea',
    required: false,
    description: 'coloca el lider de area en valor true para buscarlo',
    enum: ['true', 'false'],
  })
  @ApiQuery({
    name: 'area',
    required: false,
    description: 'coloca el area que quieres buscar',
    enum: [Area.UxUi, Area.Frontend, Area.Backend],
  })
  @ApiOperation({
    summary: 'Muestra todos integrantes',
    description:
      'Muestra los integrantes y permite filtrar por lider de equipo, lider de area o por area',
  })
  getIntegrantes(
    @Query('liderEquipo') liderEquipo?: string,
    @Query('liderArea') liderArea?: string,
    @Query('area') area?: string,
  ): IntegranteDto[] {
    return this.equipoService.getIntegrantes(liderEquipo, liderArea, area);
  }

  @Get('integrantes/:rut')
  @ApiResponse({
    status: 200,
    description: 'Obtiene el detalle de un integrante',
    type: IntegranteDto,
  })
  @ApiResponse({
    status: 404,
    description: 'El integrante con ese rut no existe',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({
    name: 'rut',
    required: true,
    description: 'Rut del integrante',
    enum: [
      Rut.delfinaHarms,
      Rut.nicoleLagos,
      Rut.franciscoHerbias,
      Rut.valentinaArriagada,
      Rut.bernardetteDiEugenio,
      Rut.andreaAravena,
      Rut.lauryAngulo,
      Rut.gabrielJones,
      Rut.eduardoOrellana,
      Rut.josePabloLubiano,
    ],
  })
  @ApiOperation({
    summary: 'Muestra un integrante por el rut',
    description: 'Muestra el detalle de un integrante por el rut',
  })
  getByRut(@Param('rut') rut: string): IntegranteDto {
    return this.equipoService.getByRut(rut);
  }
}
