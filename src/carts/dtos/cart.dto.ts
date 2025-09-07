import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsInt, IsString } from "class-validator";

export default class CartDto {

    @ApiProperty({ description: "id del carrito" })
    @IsString({ message: "el id es un string" })
    id: string;

    @ApiProperty({ description: "productos del carrito" })
    @IsArray({ message: "products es un array" })
    products: any[];

    @ApiProperty({ description: "precio total" })
    @IsInt({ message: "el total es un numero" })
    total: number;

    constructor(
        id: string,
    ) {
        this.id = id;
        this.products = [];
        this.total = 0;
    };

};