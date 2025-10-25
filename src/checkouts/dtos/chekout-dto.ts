import { randomUUID } from "crypto";

export class CheckoutDto {

    id: string;
    cartId: string;
    products: any;
    total: number

    constructor(
        cartId: string,
        products: any,
        total: number
    ) {
        this.id = randomUUID();
        this.cartId = cartId;
        this.products = products;
        this.total = total;
    };

};