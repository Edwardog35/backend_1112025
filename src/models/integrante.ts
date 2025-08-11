import { Area } from "../equipo/enum/area.enum";

export default class IntegranteDTO {

  private nombre: string;
  rut: string;
  area: Area;
  private liderArea: boolean;
  private liderEquipo: boolean;

  constructor( nombre: string, rut: string, area: Area, liderArea: boolean, liderEquipo: boolean ) {
    this.nombre = nombre;
    this.rut = rut;
    this.area = area;
    this.liderArea = liderArea;
    this.liderEquipo = liderEquipo;
  }
  
}
