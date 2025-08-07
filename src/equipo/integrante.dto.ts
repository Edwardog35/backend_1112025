type Area = 'Backend' | 'Frontend' | 'Ux/Ui';

export default class IntegranteDTO {
   nombre: string;
   rut: string;
   area: Area;
   liderArea: boolean;
   liderEquipo: boolean;

  constructor(
    nombre: string,
    rut: string,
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
