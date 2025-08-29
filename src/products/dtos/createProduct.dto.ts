import { ApiProperty } from "@nestjs/swagger";

export default class CreateProductDto {

    @ApiProperty({ description: "nombre del producto", example: "Zapatillas Deportivas" })
    name: string;

    @ApiProperty({ description: "descripcion del producto", example: "Zapatillas para niños de 6 a 8 años, ideales para correr" })
    descripction: string;

    @ApiProperty({ description: "categoria del producto", example: "Zapatillas" })
    category: string;

    @ApiProperty({ description: "cantidad del producto", example: 5, minimum: 1 })
    quantity: number;

    @ApiProperty({ description: "precio del producto", example: 25000, minimum: 100 })
    price: number;

    @ApiProperty({description: "producto destacado", example: false})
    outstanding: boolean; // agregue la propiedad outstanding


};