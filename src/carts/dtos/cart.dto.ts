import { ApiProperty } from "@nestjs/swagger";

export default class CartDto {

    @ApiProperty({ description: "id del carrito" })
    id: number;

    @ApiProperty({ description: "arreglo de productos" })
    products: any[];

    @ApiProperty({ description: "valor total, productos por cantidad" })
    total: number;

    constructor(
        id: number,
    ) {
        this.id = id;
        this.products = [];
        this.total = 0;
    };

};