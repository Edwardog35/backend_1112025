export default class Ecommerce {

    private nombre: string;
    private descripcion: string;
    private tipo: string;
    private objetivos: string[];

    constructor( nombre: string, descripcion: string, tipo: string, objetivos: string[] ) {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.tipo = tipo;
        this.objetivos = objetivos;
    };

};