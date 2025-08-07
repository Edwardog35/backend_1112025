import { Injectable } from '@nestjs/common';
import Ecommerce from 'src/models/e-commerce';

@Injectable()
export class EcommerceService {

    ecommerce: Ecommerce = new Ecommerce("asdasdad", "asdasdda", "asdasdads", "asdadsads");

    getEcommerce = () => {
        try {
            return this.ecommerce;
        } catch (error) {
            console.log(error.message);
        }
    };

};
