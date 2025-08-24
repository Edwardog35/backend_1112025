import { ApiProperty } from "@nestjs/swagger";

export default class Product {

    @ApiProperty()
    id: number;

    @ApiProperty()
    name: string;

    @ApiProperty()
    descripction: string;

    @ApiProperty()
    category: string;

    @ApiProperty()
    quantity: number;

    @ApiProperty()
    price: number;

    constructor(
        id: number,
        name: string,
        descripction: string,
        category: string,
        quantity: number,
        price: number,
    ) {
        this.id = id;
        this.name = name.toLowerCase().trim();
        this.descripction = descripction.toLowerCase().trim();
        this.category = category.toLowerCase().trim();
        this.quantity = Number(quantity);
        this.price = Number(price);
    };

};