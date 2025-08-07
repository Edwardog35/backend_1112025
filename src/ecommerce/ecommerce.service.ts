import { Injectable } from '@nestjs/common';
import Ecommerce from 'src/models/e-commerce';

@Injectable()
export class EcommerceService {

    ecommerce: Ecommerce = new Ecommerce("asdasdad", "asdasdda", "asdasdads", "asdadsads");

    getEcommerce = () => {
        return this.ecommerce;
    };

};
