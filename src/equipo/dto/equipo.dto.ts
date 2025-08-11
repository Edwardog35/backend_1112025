import Integrante from "../models/integrante.model";

export default class EquipoDTO {
    
    nombreEquipo: string;
    areas: string[];
    integrantes: Integrante[];

    constructor(nombreEquipo:string, areas:string[], integrantes: Integrante[]){
        this.nombreEquipo = nombreEquipo;
        this.areas = areas;
        this.integrantes =  integrantes;
    }

}