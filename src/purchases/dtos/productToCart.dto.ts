import { State } from "src/products/enums/state.enum";

export default class ProductToCart {

    id: number;
    name: string;
    description: string;
    category: string;
    quantity: number;
    price: number;
    state: State;

    constructor(
        id: number,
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