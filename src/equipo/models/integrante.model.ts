import { Area } from "../enums/area.enum";
import { Rut } from "../enums/rut.enum";

export default class IntegranteDTO {

  private nombre: string;
  rut: Rut;
  area: Area;
  private liderArea: boolean;
  private liderEquipo: boolean;

  constructor( nombre: string, rut: Rut, area: Area, liderArea: boolean, liderEquipo: boolean ) {
    this.nombre = nombre;
    this.rut = rut;
    this.area = area;
    this.liderArea = liderArea;
    this.liderEquipo = liderEquipo;
  }
  
}
