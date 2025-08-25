export default class Cart {

    id: number;
    products: any[];
    total: number;

    constructor(
        id: number,
    ) {
        this.id = id;
        this.products = [];
        this.total = 0;
    };

};