import { Injectable, InternalServerErrorException } from '@nestjs/common';
import EcommerceDto from './dtos/e-commerce.dto';

@Injectable()
export class EcommerceService {
  private ecommerce: EcommerceDto = new EcommerceDto(
    'Kids4Kids',
    'Es una plataforma e-commerce que promueve el consumo responsable mediante la compraventa de ropa infantil de segunda mano',
    'B2C',
    [
      'busqueda facil y organizada',
      'compra venta rapida y confiable',
      'tecnologia escalable',
    ],
  );

  getEcommerce = (): EcommerceDto => {
    try {
      return this.ecommerce;
    } catch (error) {
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };
}
