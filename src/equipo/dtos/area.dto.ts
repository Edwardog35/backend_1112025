import { ApiProperty } from "@nestjs/swagger";
import IntegranteDto from "./integrante.dto";

export default class AreaDTO {

    @ApiProperty({ description: "arreglo de integrantes Ux/Ui" })
    UxUi: IntegranteDto[] = [];

    @ApiProperty({ description: "arreglo de integrantes de Frontend" })
    Frontend: IntegranteDto[] = [];

    @ApiProperty({ description: "arreglo de integrantes de Backend" })
    Backend: IntegranteDto[] = [];

    constructor(UxUi: IntegranteDto[] = [], Frontend: IntegranteDto[] = [], Backend: IntegranteDto[] = []) {
        this.UxUi = UxUi;
        this.Frontend = Frontend;
        this.Backend = Backend;
    };

};