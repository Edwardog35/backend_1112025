import { State } from "../enums/state.enum";

export default class Product {

    id: number;
    name: string;
    descripction: string;
    category: string;
    quantity: number;
    price: number;
    outstanding: boolean;
    state: State;

    constructor(
        id: number,
        name: string,
        descripction: string,
        category: string,
        quantity: number,
        price: number,
        state: State
    ) {
        this.id = id;
        this.name = name.toLowerCase().trim();
        this.descripction = descripction.toLowerCase().trim();
        this.category = category.toLowerCase().trim();
        this.quantity = Number(quantity);
        this.price = Number(price);
        this.outstanding = false;
        this.state = state;
    };

};