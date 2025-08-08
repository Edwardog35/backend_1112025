import { Injectable, NotFoundException } from '@nestjs/common';
import EquipoDTO from 'src/equipo/dto/equipo.dto';
import Integrante from 'src/models/integrante';
import AreaDTO from './dto/areas.dto';

@Injectable()
export class EquipoService {

  private integrantes: Integrante[] = [
    new Integrante('Eduardo Orellana Gutierrez', '12694312-1', 'Backend', false, false),
    new Integrante('Jose Pablo Lubiano', '15070503-7', 'Backend', false, false),
    new Integrante('Gabriel Jones', '17375400-0', 'Backend', true, false),
    new Integrante('Laury Angulo', '27139293-1', 'Frontend', true, false),
    new Integrante('Nicole Lagos', '19164989-3', 'Ux/Ui', false, false),
    new Integrante('Delfina Harms', '17533617-6', 'Ux/Ui', true, false),
    new Integrante('Francisco Herbias', '16015928-6', 'Ux/Ui', false, false),
    new Integrante('Valentina Arriagada', '17959867-1', 'Ux/Ui', false, false),
    new Integrante( 'Bernardette Di Eugenio', '25535210-5', 'Ux/Ui', false, false),
    new Integrante('Andrea Aravena', '19616827-3', 'Frontend', false, true)
  ];
  
  private equipo: EquipoDTO = new EquipoDTO('Grupo 4', ['Ux/Ui', 'Frontend', 'Backend'], this.integrantes);

  getEquipo = (): EquipoDTO | undefined => {
    try {
      return this.equipo;
    } catch (error) {
      console.log(error.message);
    }
  };
  
  getAreas = (): AreaDTO | undefined => {
    try {
      const uxui = this.integrantes.filter(integrante => integrante.area.toLowerCase() === this.equipo.areas[0].toLowerCase());
      const frontend = this.integrantes.filter(integrante => integrante.area.toLowerCase() === this.equipo.areas[1].toLowerCase());
      const backend = this.integrantes.filter(integrante => integrante.area.toLowerCase() === this.equipo.areas[2].toLowerCase());
      return new AreaDTO(uxui, frontend, backend);
    } catch (error) {
      console.log(error.message);
    }
  };

  getIntegrantes = (area?: string): Integrante[] | void => {
    try { 
      const integrantesFound = area ? this.integrantes.filter((integrante) => integrante.area.toLowerCase() === area.toLowerCase()) : this.integrantes;
      if(integrantesFound?.length === 0) throw new NotFoundException(`El area con nombre: ${area}, no existe..`)
      return integrantesFound;
    } catch (error) {
      console.log(error.message);
    }
  };

  getByRut = (rut: string): Integrante | void => {
    try {
      const integrante = this.integrantes.find((integrante) => integrante.rut === rut);
      if(!integrante) throw new NotFoundException(`Integrante con RUT: ${rut}, no encontrado..`);
      return integrante;
    } catch (error) {
      console.log(error.message);
    }
  };

}
