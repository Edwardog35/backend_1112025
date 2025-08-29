import { ApiProperty } from "@nestjs/swagger";

export default class ProductToCart {

    @ApiProperty({ description: "id del producto", example: 1 })
    id: number;

    @ApiProperty({ description: "nombre del producto", example: "chaqueta invierno niño" })
    name: string;

    @ApiProperty({ description: "descripcion del producto", example: "Chaqueta térmica impermeable para niños de 5 a 7 años, con forro polar interior y capucha desmontable." })
    description: string;

    @ApiProperty({ description: "categoria del producto", example: "chaquetas" })
    category: string;

    @ApiProperty({ description: "cantidad del producto", example: 1, minimum: 1, maximum: 1 })
    quantity: number;

    @ApiProperty({ description: "precio del producto", example: 35000, minimum: 100 })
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