import { Category } from "../enums/category.enum";
import { State } from "../enums/state.enum";

export default class ProductDto {

    id: number;
    name: string;
    descripction: string;
    category: Category;
    quantity: number;
    price: number;
    outstanding: boolean;
    state: State;

    constructor(
        id: number,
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