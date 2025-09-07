import IntegranteDto from "./integrante.dto";
import { Area } from "../enums/area.enum";
import { ApiProperty } from "@nestjs/swagger";

export default class EquipoDTO {
    
    @ApiProperty({ description: "nombre del equipo" })
    nombreEquipo: string;

    @ApiProperty({ description: "areas del equipo" })
    areas: Area[];

    @ApiProperty({ description: "integrantes del equipo" })
    integrantes: IntegranteDto[];

    constructor(nombreEquipo:string, areas: Area[], integrantes: IntegranteDto[]) {
        this.nombreEquipo = nombreEquipo;
        this.areas = areas;
        this.integrantes =  integrantes;
    }

}