import { Injectable } from '@nestjs/common';
import Equipo from 'src/models/equipo';
import { Integrante } from 'src/models/integrante';

@Injectable()
export class EquipoService {
  integrantes: Integrante[] = [
    new Integrante(
      'Eduardo Orellana Gutierrez',
      '12694312-1',
      'Backend',
      false,
      false,
    ),
    new Integrante('Jose Pablo Lubiano', '15070503-7', 'Backend', false, false),
    new Integrante('Gabriel Jones', '17375400-0', 'Backend', true, false),
    new Integrante('Laury Angulo', '27139293-1', 'Frontend', true, false),
    new Integrante('Nicole Lagos', '19164989-3', 'Ux/Ui', false, false),
    new Integrante('Delfina Harms', '17533617-6', 'Ux/Ui', true, false),
    new Integrante('Francisco Herbias', '16015928-6', 'Ux/Ui', false, false),
    new Integrante('Valentina Arriagada', '17959867-1', 'Ux/Ui', false, false),
    new Integrante(
      'Bernardette Di Eugenio',
      '25535210-5',
      'Ux/Ui',
      false,
      false,
    ),
    new Integrante('Andrea Aravena', '19616827-3', 'Frontend', false, true),
  ];
  equipo: Equipo[] = [
    new Equipo('Grupo 4', ['Frontend', 'Backend', 'Ux/Ui'], this.integrantes),
  ];

  getByRut = (rut: string) => {
    return this.integrantes.find((integrante) => integrante.rut === rut);
  };

  getIntegrantes = (area?: string) => {
    if (area) {
      return this.integrantes.filter(
        (integrante) => integrante.area.toLowerCase() === area.toLowerCase(),
      );
    }
    
    return this.integrantes;
  };
  getEquipo = () => {
    return this.equipo;
  };
}
