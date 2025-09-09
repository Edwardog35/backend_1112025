import { ApiProperty } from "@nestjs/swagger";
import { Category } from "../enums/category.enum";
import { State } from "../enums/state.enum";
import { Gender } from "../enums/gender.emun";

export default class ProductDto {

    @ApiProperty({ description: "id del producto" })
    id: string;

    @ApiProperty({ description: "nombre del producto" })
    name: string;

    @ApiProperty({ description: "descripcion del producto" })
    descripction: string;

    @ApiProperty({ description: "categoria del producto" })
    category: Category;

    @ApiProperty({ description: "cantidad del producto" })
    quantity: number;

    @ApiProperty({ description: "precio del producto" })
    price: number;

    @ApiProperty({ description: "producto destacado o no" })
    outstanding: boolean;

    @ApiProperty({ description: "estado del producto" })
    state: State;

    @ApiProperty({ description: "genero del producto" })
    gender: Gender

    constructor(
        id: string,
        name: string,
        descripction: string,
        category: Category,
        quantity: number,
        price: number,
        state: State,
        gender: Gender
    ) {
        this.id = id;
        this.name = name.toLowerCase().trim();
        this.descripction = descripction.toLowerCase().trim();
        this.category = category;
        this.quantity = Number(quantity);
        this.price = Number(price);
        this.outstanding = false;
        this.state = state;
        this.gender = gender;
    };

};