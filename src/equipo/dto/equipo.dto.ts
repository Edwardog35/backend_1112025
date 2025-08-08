import Integrante from "../../models/integrante";

export default class Equipo{
    nombreEquipo: string;
    areas: string[];
    integrantes: Integrante[];

    constructor(nombreEquipo:string, areas:string[], integrantes: Integrante[]){
        this.nombreEquipo = nombreEquipo;
        this.areas = areas;
        this.integrantes =  integrantes;
    }

}