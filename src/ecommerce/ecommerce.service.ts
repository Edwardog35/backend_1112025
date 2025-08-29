import { Injectable, InternalServerErrorException } from '@nestjs/common';
import Ecommerce from 'src/ecommerce/models/e-commerce.model';

@Injectable()
export class EcommerceService {

    private ecommerce: Ecommerce = new Ecommerce("Kids4Kids", "Es una plataforma e-commerce que promueve el consumo responsable mediante la compraventa de ropa infantil de segunda mano", "B2C", ["busqueda facil y organizada", "compra venta rapida y confiable", "tecnologia escalable"]);

    getEcommerce = () => {
        try {
            return this.ecommerce;
        } catch (error) {
            throw new InternalServerErrorException("Hubo un error en el backend..");
        }
    };

};
