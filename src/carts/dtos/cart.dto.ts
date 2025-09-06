export default class CartDto {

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