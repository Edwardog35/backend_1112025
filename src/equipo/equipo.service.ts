import { HttpException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import Integrante from 'src/equipo/models/integrante.model';
import EquipoDTO from 'src/equipo/dto/equipo.dto';
import AreaDTO from './dto/area.dto';
import { Area } from './enum/area.enum';

@Injectable()
export class EquipoService {

  private integrantes: Integrante[] = [
    new Integrante('Nicole Lagos', '19164989-3', Area.UxUi, false, false),
    new Integrante('Delfina Harms', '17533617-6', Area.UxUi, true, false),
    new Integrante('Francisco Herbias', '16015928-6', Area.UxUi, false, false),
    new Integrante('Valentina Arriagada', '17959867-1', Area.UxUi, false, false),
    new Integrante( 'Bernardette Di Eugenio', '25535210-5', Area.UxUi, false, false),
    new Integrante('Laury Angulo', '27139293-1', Area.Frontend, true, false),
    new Integrante('Andrea Aravena', '19616827-3', Area.Frontend, false, true),
    new Integrante('Eduardo Orellana Gutierrez', '12694312-1', Area.Backend, false, false),
    new Integrante('Jose Pablo Lubiano', '15070503-7', Area.Backend, false, false),
    new Integrante('Gabriel Jones', '17375400-0', Area.Backend, true, false)
  ];
  
  private equipo: EquipoDTO = new EquipoDTO('Grupo 4', [Area.UxUi, Area.Frontend, Area.Backend], this.integrantes);

  getEquipo = (): EquipoDTO | undefined => {
    try {
      return this.equipo;
    } catch (error) {
      throw new InternalServerErrorException("Hubo un error en el servidor..");
    }
  };
  
  getAreas = (): AreaDTO | undefined => {
    try {
      const uxui = this.integrantes.filter(integrante => integrante.area.toLowerCase() === this.equipo.areas[0].toLowerCase());
      const frontend = this.integrantes.filter(integrante => integrante.area.toLowerCase() === this.equipo.areas[1].toLowerCase());
      const backend = this.integrantes.filter(integrante => integrante.area.toLowerCase() === this.equipo.areas[2].toLowerCase());
      return new AreaDTO(uxui, frontend, backend);
    } catch (error) {
      throw new InternalServerErrorException("Hubo un error en el servidor..");
    }
  };

  getIntegrantes = (area?: string): Integrante[] | void => {
    try { 
      const integrantesFound = area ? this.integrantes.filter((integrante) => integrante.area.toLowerCase() === area.toLowerCase()) : this.integrantes;
      if(integrantesFound?.length === 0) throw new NotFoundException(`El area con nombre: ${area}, no existe..`)
      return integrantesFound;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el servidor..");
    }
  };

  getByRut = (rut: string): Integrante | void => {
    try {
      const integrante = this.integrantes.find((integrante) => integrante.rut === rut);
      if(!integrante) throw new NotFoundException(`Integrante con RUT: ${rut}, no existe..`);
      return integrante;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el servidor..");
    }
  };

}
