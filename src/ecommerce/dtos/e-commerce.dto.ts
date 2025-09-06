export default class EcommerceDto {

    nombre: string;
    descripcion: string;
    tipo: string;
    objetivos: string[];

    constructor( nombre: string, descripcion: string, tipo: string, objetivos: string[] ) {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.tipo = tipo;
        this.objetivos = objetivos;
    };

};