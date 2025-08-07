import { Injectable } from '@nestjs/common';
import Equipo from 'src/models/equipo';
import IntegranteDTO from 'src/equipo/integrante.dto';

@Injectable()
export class EquipoService {

  integrantes: IntegranteDTO[] = [
    new IntegranteDTO('Eduardo Orellana Gutierrez', '12694312-1', 'Backend', false, false),
    new IntegranteDTO('Jose Pablo Lubiano', '15070503-7', 'Backend', false, false),
    new IntegranteDTO('Gabriel Jones', '17375400-0', 'Backend', true, false),
    new IntegranteDTO('Laury Angulo', '27139293-1', 'Frontend', true, false),
    new IntegranteDTO('Nicole Lagos', '19164989-3', 'Ux/Ui', false, false),
    new IntegranteDTO('Delfina Harms', '17533617-6', 'Ux/Ui', true, false),
    new IntegranteDTO('Francisco Herbias', '16015928-6', 'Ux/Ui', false, false),
    new IntegranteDTO('Valentina Arriagada', '17959867-1', 'Ux/Ui', false, false),
    new IntegranteDTO( 'Bernardette Di Eugenio', '25535210-5', 'Ux/Ui', false, false),
    new IntegranteDTO('Andrea Aravena', '19616827-3', 'Frontend', false, true)
  ];
  
  equipo: Equipo = new Equipo('Grupo 4', ['Frontend', 'Backend', 'Ux/Ui'], this.integrantes)

  getByRut = (rut: string) => {
    return this.integrantes.find((integrante) => integrante.rut === rut);
  };

  getIntegrantes = (area?: string) => {
    if (area) return this.integrantes.filter((integrante) => integrante.area.toLowerCase() === area.toLowerCase());
    return this.integrantes;
  };
  
  getEquipo = () => {
    return this.equipo;
  };

  getAreas = () => {
    return this.equipo.areas;
  };
}
