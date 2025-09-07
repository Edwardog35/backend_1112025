import { ApiProperty } from "@nestjs/swagger";

export default class EcommerceDto {

    @ApiProperty({ description: "nombre de la ecommerce" })
    nombre: string;

    @ApiProperty({ description: "descripcion de la ecommerce" })
    descripcion: string;

    @ApiProperty({ description: "tipo de ecommerce" })
    tipo: string;

    @ApiProperty({ description: "objetivos de la ecommerce" })
    objetivos: string[];

    constructor( nombre: string, descripcion: string, tipo: string, objetivos: string[] ) {

        this.nombre = nombre;
        this.descripcion = descripcion;
        this.tipo = tipo;
        this.objetivos = objetivos;
    };

};