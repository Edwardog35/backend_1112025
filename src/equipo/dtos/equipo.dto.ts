import IntegranteDto from "./integrante.dto";
import { Area } from "../enums/area.enum";

export default class EquipoDTO {
    
    nombreEquipo: string;
    areas: Area[];
    integrantes: IntegranteDto[];

    constructor(nombreEquipo:string, areas: Area[], integrantes: IntegranteDto[]) {
        this.nombreEquipo = nombreEquipo;
        this.areas = areas;
        this.integrantes =  integrantes;
    }

}