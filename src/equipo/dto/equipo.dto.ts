import Integrante from "../models/integrante.model";
import { Area } from "../enum/area.enum";
import { ApiProperty } from "@nestjs/swagger";

export default class EquipoDTO {
    
    @ApiProperty()
    nombreEquipo: string;

    @ApiProperty()
    areas: Area[];

    @ApiProperty()
    integrantes: Integrante[];

    constructor(nombreEquipo:string, areas: Area[], integrantes: Integrante[]) {
        this.nombreEquipo = nombreEquipo;
        this.areas = areas;
        this.integrantes =  integrantes;
    }

}