import { ApiProperty } from "@nestjs/swagger";
import { Area } from "../enum/area.enum";

export default class IntegranteDTO {

  @ApiProperty()
  private nombre: string;

  @ApiProperty()
  rut: string;

  @ApiProperty()
  area: Area;

  @ApiProperty()
  private liderArea: boolean;

  @ApiProperty()
  private liderEquipo: boolean;

  constructor( nombre: string, rut: string, area: Area, liderArea: boolean, liderEquipo: boolean ) {
    this.nombre = nombre;
    this.rut = rut;
    this.area = area;
    this.liderArea = liderArea;
    this.liderEquipo = liderEquipo;
  }
  
}
