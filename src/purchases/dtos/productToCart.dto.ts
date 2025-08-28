import { ApiProperty } from "@nestjs/swagger";

export default class ProductToCart {

    @ApiProperty({ default: 1 })
    id: number;

    @ApiProperty({ default: "chaqueta invierno niño" })
    name: string;

    @ApiProperty({ default: "Chaqueta térmica impermeable para niños de 5 a 7 años, con forro polar interior y capucha desmontable." })
    description: string;

    @ApiProperty({ default: "chaquetas" })
    category: string;

    @ApiProperty({ default: 1 })
    quantity: number;

    @ApiProperty({ default: 35000 })
    price: number;

    constructor(
        id: number,
        name: string,
        description: string,
        category: string,
        price: number,
    ) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.category = category;
        this.quantity = 1;
        this.price = price;
    };

};