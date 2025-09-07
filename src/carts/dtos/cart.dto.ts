import { ApiProperty } from "@nestjs/swagger";

export default class CartDto {

    @ApiProperty({ description: "id del carrito" })
    id: number;

    @ApiProperty({ description: "productos del carrito" })
    products: any[];

    @ApiProperty({ description: "precio total" })
    total: number;

    constructor(
        id: number,
    ) {
        this.id = id;
        this.products = [];
        this.total = 0;
    };

};