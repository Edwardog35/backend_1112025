export class CreateCheckoutDto {

    cartId: string;
    products: any[];
    total: number;

    constructor(
        cartId: string,
        products: any[],
        total: number
    ) {
        this.cartId = cartId;
        this.products = products;
        this.total = total;
    };
};