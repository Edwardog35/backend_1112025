import { Controller, Get } from '@nestjs/common';
import { CheckoutsService } from './checkouts.service';
import { CheckoutDto } from './dtos/chekout-dto';

@Controller('checkouts')
export class CheckoutsController {

    constructor( private readonly checkoutsService: CheckoutsService ) {};

    @Get()
    getCheckouts(): CheckoutDto[] {
        return this.checkoutsService.getCheckouts();
    };

};