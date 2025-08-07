import IntegranteDTO from "../equipo/integrante.dto";

export default class Equipo{
    nombreEquipo: string;
    areas: string[];
    integrantes: IntegranteDTO[];

    constructor(nombreEquipo:string, areas:string[], integrantes: IntegranteDTO[]){
        this.nombreEquipo = nombreEquipo;
        this.areas = areas;
        this.integrantes =  integrantes;
    }

}