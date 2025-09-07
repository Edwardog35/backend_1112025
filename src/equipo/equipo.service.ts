import { HttpException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import IntegranteDto from './dtos/integrante.dto';
import EquipoDTO from 'src/equipo/dtos/equipo.dto';
import AreaDTO from './dtos/area.dto';
import { Area } from './enums/area.enum';
import { Rut } from './enums/rut.enum';

@Injectable()
export class EquipoService {

  private integrantes: IntegranteDto[] = [
    new IntegranteDto('Nicole Lagos', Rut.rut1, Area.UxUi, false, false),
    new IntegranteDto('Delfina Harms', Rut.rut2, Area.UxUi, true, false),
    new IntegranteDto('Francisco Herbias', Rut.rut3, Area.UxUi, false, false),
    new IntegranteDto('Valentina Arriagada', Rut.rut4, Area.UxUi, false, false),
    new IntegranteDto( 'Bernardette Di Eugenio', Rut.rut5, Area.UxUi, false, false),
    new IntegranteDto('Laury Angulo', Rut.rut6, Area.Frontend, true, false),
    new IntegranteDto('Andrea Aravena', Rut.rut7, Area.Frontend, false, true),
    new IntegranteDto('Eduardo Orellana', Rut.rut8, Area.Backend, false, false),
    new IntegranteDto('Jose Pablo Lubiano', Rut.rut9, Area.Backend, false, false),
    new IntegranteDto('Gabriel Jones', Rut.rut10, Area.Backend, true, false)
  ];
  
  private equipo: EquipoDTO = new EquipoDTO('Grupo 4', [Area.UxUi, Area.Frontend, Area.Backend], this.integrantes);

  getEquipo = (): EquipoDTO => {
    try {
      return this.equipo;
    } catch (error) {
      throw new InternalServerErrorException("Hubo un error en el servidor..");
    }
  };
  
  getAreas = (): AreaDTO => {
    try {
      return new AreaDTO( Area.UxUi, Area.Frontend, Area.Backend );
    } catch (error) {
      throw new InternalServerErrorException("Hubo un error en el servidor..");
    }
  };

  getIntegrantes = (liderEquipo?: string, liderArea?: string, area?: string): IntegranteDto[] => {
    try {
      const equipoTrue = liderEquipo?.toLowerCase().trim() === "true" ? true : false;
      const areaTrue = liderArea?.toLowerCase().trim() === "true" ? true : false;
      const integrantesFound = liderEquipo ? this.integrantes.filter(integrante => integrante.liderEquipo === equipoTrue)
      : area && liderArea ? this.integrantes.filter((integrante) => integrante.area.toLowerCase() === area.toLowerCase().trim() && integrante.liderArea === areaTrue)
      : area ? this.integrantes.filter((integrante) => integrante.area.toLowerCase() === area.toLowerCase())
      : liderArea ? this.integrantes.filter((integrante) => integrante.liderArea === areaTrue)
      : this.integrantes;
      if(integrantesFound?.length === 0) throw new NotFoundException(`El area con nombre: ${area}, no existe..`)
      return integrantesFound;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el servidor..");
    }
  };

  getByRut = (rut: string): IntegranteDto => {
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
