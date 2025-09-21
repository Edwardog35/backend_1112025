import { ApiProperty } from '@nestjs/swagger';
import { Area } from '../enums/area.enum';
import { Rut } from '../enums/rut.enum';

export default class IntegranteDTO {
  @ApiProperty({ description: 'nombre del integrante' })
  nombre: string;

  @ApiProperty({ description: 'rut del integrante' })
  rut: Rut;

  @ApiProperty({ description: 'area del integrante' })
  area: Area;

  @ApiProperty({ description: 'si es lider de area o no' })
  liderArea: boolean;

  @ApiProperty({ description: 'si es lider de equipo o no' })
  liderEquipo: boolean;

  constructor(
    nombre: string,
    rut: Rut,
    area: Area,
    liderArea: boolean,
    liderEquipo: boolean,
  ) {
    this.nombre = nombre;
    this.rut = rut;
    this.area = area;
    this.liderArea = liderArea;
    this.liderEquipo = liderEquipo;
  }
}
