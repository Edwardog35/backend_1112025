import {
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import IntegranteDto from './dtos/integrante.dto';
import EquipoDTO from 'src/equipo/dtos/equipo.dto';
import AreaDTO from './dtos/area.dto';
import { Area } from './enums/area.enum';
import { Rut } from './enums/rut.enum';
import { Name } from './enums/name.enum';

@Injectable()
export class EquipoService {
  private integrantes: IntegranteDto[] = [
    new IntegranteDto(
      Name.delfinaHarms,
      Rut.delfinaHarms,
      Area.UxUi,
      true,
      false,
    ),
    new IntegranteDto(
      Name.nicoleLagos,
      Rut.nicoleLagos,
      Area.UxUi,
      false,
      false,
    ),
    new IntegranteDto(
      Name.franciscoHerbias,
      Rut.franciscoHerbias,
      Area.UxUi,
      false,
      false,
    ),
    new IntegranteDto(
      Name.valentinaArriagada,
      Rut.valentinaArriagada,
      Area.UxUi,
      false,
      false,
    ),
    new IntegranteDto(
      Name.bernardetteDiEugenio,
      Rut.bernardetteDiEugenio,
      Area.UxUi,
      false,
      false,
    ),
    new IntegranteDto(
      Name.andreaAravena,
      Rut.andreaAravena,
      Area.Frontend,
      false,
      true,
    ),
    new IntegranteDto(
      Name.lauryAngulo,
      Rut.lauryAngulo,
      Area.Frontend,
      true,
      false,
    ),
    new IntegranteDto(
      Name.gabrielJones,
      Rut.gabrielJones,
      Area.Backend,
      true,
      false,
    ),
    new IntegranteDto(
      Name.eduardoOrellana,
      Rut.eduardoOrellana,
      Area.Backend,
      false,
      false,
    ),
    new IntegranteDto(
      Name.josePabloLubiano,
      Rut.josePabloLubiano,
      Area.Backend,
      false,
      false,
    ),
  ];

  private equipo: EquipoDTO = new EquipoDTO(
    'Grupo 4: Loopi',
    [Area.UxUi, Area.Frontend, Area.Backend],
    this.integrantes,
  );

  getEquipo = (): EquipoDTO => {
    try {
      return this.equipo;
    } catch (error) {
      throw new InternalServerErrorException('Hubo un error en el servidor..');
    }
  };

  getAreas = (): AreaDTO => {
    try {
      return new AreaDTO(Area.UxUi, Area.Frontend, Area.Backend);
    } catch (error) {
      throw new InternalServerErrorException('Hubo un error en el servidor..');
    }
  };

  getIntegrantes = (
    liderEquipo?: string,
    liderArea?: string,
    area?: string,
  ): IntegranteDto[] => {
    try {
      const equipoTrue =
        liderEquipo?.toLowerCase().trim() === 'true' ? true : false;
      const areaTrue =
        liderArea?.toLowerCase().trim() === 'true' ? true : false;
      const integrantesFound =
        liderEquipo && liderArea && area
          ? this.integrantes.filter(
              (integrante) =>
                integrante.liderEquipo === equipoTrue &&
                integrante.liderArea === areaTrue &&
                integrante.area.toLowerCase() === area.toLowerCase().trim(),
            )
          : liderEquipo && liderArea
            ? this.integrantes.filter(
                (integrante) =>
                  integrante.liderEquipo === equipoTrue &&
                  integrante.liderArea === areaTrue,
              )
            : liderEquipo && area
              ? this.integrantes.filter(
                  (integrante) =>
                    integrante.liderEquipo === equipoTrue &&
                    integrante.area.toLowerCase() === area.toLowerCase().trim(),
                )
              : liderArea && area
                ? this.integrantes.filter(
                    (integrante) =>
                      integrante.liderArea === areaTrue &&
                      integrante.area.toLowerCase() ===
                        area.toLowerCase().trim(),
                  )
                : liderEquipo
                  ? this.integrantes.filter(
                      (integrante) => integrante.liderEquipo === equipoTrue,
                    )
                  : liderArea
                    ? this.integrantes.filter(
                        (integrante) => integrante.liderArea === areaTrue,
                      )
                    : area
                      ? this.integrantes.filter(
                          (integrante) =>
                            integrante.area.toLowerCase() ===
                            area.toLowerCase(),
                        )
                      : this.integrantes;
      if (integrantesFound?.length === 0)
        throw new NotFoundException(`El area con nombre: ${area}, no existe..`);
      return integrantesFound;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el servidor..');
    }
  };

  getByRut = (rut: string): IntegranteDto => {
    try {
      const integrante = this.integrantes.find(
        (integrante) => integrante.rut === rut,
      );
      if (!integrante)
        throw new NotFoundException(`Integrante con RUT: ${rut}, no existe..`);
      return integrante;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el servidor..');
    }
  };
}
