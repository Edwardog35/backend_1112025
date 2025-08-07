import { Injectable } from '@nestjs/common';
import Equipo from 'src/models/equipo';
import IntegranteDTO from 'src/equipo/dto/integrante.dto';
import AreaDTO from './dto/areas.dto';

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
  
  equipo: Equipo = new Equipo('Grupo 4', ['Ux/Ui', 'Frontend', 'Backend'], this.integrantes);

  getEquipo = () => {
    try {
      return this.equipo;
    } catch (error) {
      console.log(error.message);
    }
  };
  
  getAreas = () => {
    try {
      const uxui = this.integrantes.filter(integrante => integrante.area.toLowerCase() === this.equipo.areas[0].toLowerCase());
      const frontend = this.integrantes.filter(integrante => integrante.area.toLowerCase() === this.equipo.areas[1].toLowerCase());
      const backend = this.integrantes.filter(integrante => integrante.area.toLowerCase() === this.equipo.areas[2].toLowerCase());
      return new AreaDTO(uxui, frontend, backend);
    } catch (error) {
      console.log(error.message);
    }
  };

  getIntegrantes = (area?: string) => {
    try {
      if (area) return this.integrantes.filter((integrante) => integrante.area.toLowerCase() === area.toLowerCase());
      return this.integrantes;
    } catch (error) {
      console.log(error.message);
    }
  };

  getByRut = (rut: string) => {
    try {
      return this.integrantes.find((integrante) => integrante.rut === rut);
    } catch (error) {
      console.log(error.message);
    }
  };

}
