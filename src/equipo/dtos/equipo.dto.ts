import Integrante from "../models/integrante.model";
import { Area } from "../enum/area.enum";

export default class EquipoDTO {
    
    nombreEquipo: string;
    areas: Area[];
    integrantes: Integrante[];

    constructor(nombreEquipo:string, areas: Area[], integrantes: Integrante[]) {
        this.nombreEquipo = nombreEquipo;
        this.areas = areas;
        this.integrantes =  integrantes;
    }

}