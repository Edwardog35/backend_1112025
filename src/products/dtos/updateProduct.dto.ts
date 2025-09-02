import { ApiProperty } from "@nestjs/swagger";
import { State } from "../enums/state.enum";
import { Category } from "../enums/category.enum";

export default class UpdateProductDto {

   @ApiProperty({ description: "nombre del producto", example: "chaqueta invierno niño" })
    name?: string;

    @ApiProperty({ description: "descripcion del producto", example: "Chaqueta térmica impermeable para niños de 5 a 7 años, con forro polar interior y capucha desmontable." })
    descripction?: string;

    @ApiProperty({ description: "categoria del producto", example: Category.category1 })
    category?: Category;

    @ApiProperty({ description: "cantidad del producto", example: 10, minimum: 1 })
    quantity?: number;

    @ApiProperty({ description: "precio del producto", example: 45000, minimum: 1 })
    price?: number;

    @ApiProperty({ description: "estado del producto", example: State.likeNew })
    state?: State;

};