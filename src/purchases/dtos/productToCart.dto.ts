import { ApiProperty } from "@nestjs/swagger";
import { State } from "src/products/enums/state.enum";

export default class ProductToCart {

    @ApiProperty({ description: "id del producto" })
    id: string;

    @ApiProperty({ description: "nombre del producto" })
    name: string;

    @ApiProperty({ description: "descripcion del producto" })
    description: string;

    @ApiProperty({ description: "categoria del producto" })
    category: string;

    @ApiProperty({ description: "cantidad del producto" })
    quantity: number;

    @ApiProperty({ description: "precio del producto" })
    price: number;

    @ApiProperty({ description: "estado del producto" })
    state: State;

    constructor(
        id: string,
        name: string,
        description: string,
        category: string,
        price: number,
        state: State
    ) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.category = category;
        this.quantity = 1;
        this.price = price;
        this.state = state
    };

};