import { ApiProperty } from "@nestjs/swagger";
import { State } from "../enums/state.enum";
import { Category } from "../enums/category.enum";
import { IsInt, IsString, Length, Min } from "class-validator";
import { Gender } from "../enums/gender.emun";

export default class CreateProductDto {

    @ApiProperty({ description: "nombre del producto", example: "Zapatillas Deportivas" })
    @IsString({ message: "el nombre es un string" })
    @Length(3, 30, { message: 'El nombre debe contener entre 3 a 30 caracteres' })
    name: string;

    @ApiProperty({ description: "descripcion del producto", example: "Zapatillas para niños de 6 a 8 años, ideales para correr" })
    @IsString({ message: "la desripcion es un string" })
    @Length(30, 100, { message: 'La descripcion debe contener entre 10 a 50 caracteres' })
    descripction: string;

    @ApiProperty({ description: "categoria del producto", example: "Zapatillas" })
    @IsString({ message: "la categoria es un string" })
    category: Category;

    @ApiProperty({ description: "cantidad del producto", example: 5, minimum: 1 })
    @IsInt({ message: "la cantidad es un numero" })
    @Min(1, { message: "la cantidad minima es 1" })
    quantity: number;

    @ApiProperty({ description: "precio del producto", example: 25000, minimum: 100 })
    @IsInt({ message: "el precio es un numero" })
    @Min(1000, { message: "el precio minimo es 1000" })
    price: number;

    @ApiProperty({ description: "estado del producto", example: "como nuevo" })
    @IsString({ message: "el estado es un string" })
    state: State;

    @ApiProperty({ description: "genero del producto", example: "masculino" })
    @IsString({ message: "el genero es un string" })
    gender: Gender;

};