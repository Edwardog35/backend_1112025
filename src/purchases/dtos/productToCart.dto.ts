import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsString, Length, Min } from "class-validator";
import { State } from "src/products/enums/state.enum";

export default class ProductToCart {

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
    description: string;

    @ApiProperty({ description: "categoria del producto" })
    @IsString({ message: "la categoria es un string" })
    category: string;

    @ApiProperty({ description: "cantidad del producto" })
    @IsInt({ message: "la cantidad es un numero" })
    @Min(1, { message: "la cantidad minima es 1" })
    quantity: number;

    @ApiProperty({ description: "precio del producto" })
    @IsInt({ message: "el precio es un numero" })
    @Min(1000, { message: "el precio minimo es 1000" })
    price: number;

    @ApiProperty({ description: "estado del producto" })
    @IsString({ message: "el estado es un string" })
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