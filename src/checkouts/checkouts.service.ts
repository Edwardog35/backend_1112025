import { HttpException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CheckoutDto } from './dtos/chekout-dto';
import { CreateCheckoutDto } from './dtos/create-checkout.dto';

@Injectable()
export class CheckoutsService {3

    private checkouts: CheckoutDto[] = [];

    getCheckouts = (): CheckoutDto[] => {
        try {
            return this.checkouts;
        } catch (error) {
            if (error instanceof HttpException) throw error;
            throw new InternalServerErrorException('Hubo un error en el backend..');
        }
    };

    createCheckout = (createCheckoutdto: CreateCheckoutDto): CheckoutDto => {
        try {
            const newCheckout: CheckoutDto = new CheckoutDto( createCheckoutdto.cartId, createCheckoutdto.products, createCheckoutdto.total );
            this.checkouts.push(newCheckout);
            return newCheckout;
        } catch (error) {
            if (error instanceof HttpException) throw error;
            throw new InternalServerErrorException('Hubo un error en el backend..');
        }
    };

};
