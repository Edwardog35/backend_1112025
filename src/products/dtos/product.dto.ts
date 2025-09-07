import { ApiProperty } from "@nestjs/swagger";
import { Category } from "../enums/category.enum";
import { State } from "../enums/state.enum";
import { IsBoolean, IsInt, IsLowercase, IsString, Length, Min } from "class-validator";

export default class ProductDto {

    @ApiProperty({ description: "id del producto" })
    @IsString({ message: "el id es un string" })
    id: string;

    @ApiProperty({ description: "nombre del producto" })
    @IsString({ message: "el nombre es un string" })
    @Length(3, 30, { message: 'El nombre debe contener entre 3 a 30 caracteres' })
    name: string;

    @ApiProperty({ description: "descripcion del producto" })
    @IsString({ message: "la desripcion es un string" })
    @Length(10, 50, { message: 'La descripcion debe contener entre 10 a 50 caracteres' })
    descripction: string;

    @ApiProperty({ description: "categoria del producto" })
    @IsString({ message: "la categoria es un string" })
    category: Category;

    @ApiProperty({ description: "cantidad del producto" })
    @IsInt({ message: "la cantidad es un numero" })
    @Min(1, { message: "la cantidad minima es 1" })
    quantity: number;

    @ApiProperty({ description: "precio del producto" })
    @IsInt({ message: "el precio es un numero" })
    @Min(1000, { message: "el precio minimo es 1000" })
    price: number;

    @ApiProperty({ description: "producto destacado o no" })
    @IsBoolean({ message: "outstanding es boolean" })
    outstanding: boolean;

    @ApiProperty({ description: "estado del producto" })
    @IsString({ message: "el estado es un string" })
    state: State;

    constructor(
        id: string,
        name: string,
        descripction: string,
        category: Category,
        quantity: number,
        price: number,
        state: State
    ) {
        this.id = id;
        this.name = name.toLowerCase().trim();
        this.descripction = descripction.toLowerCase().trim();
        this.category = category;
        this.quantity = Number(quantity);
        this.price = Number(price);
        this.outstanding = false;
        this.state = state;
    };

};