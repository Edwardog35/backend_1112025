import { ApiProperty } from "@nestjs/swagger";
import Integrante from "../models/integrante.model";

export default class AreaDTO {

    @ApiProperty()
    UxUi: Integrante[] = [];

    @ApiProperty()
    Frontend: Integrante[] = [];

    @ApiProperty()
    Backend: Integrante[] = [];

    constructor(UxUi: Integrante[] = [], Frontend: Integrante[] = [], Backend: Integrante[] = []) {
        this.UxUi = UxUi;
        this.Frontend = Frontend;
        this.Backend = Backend;
    };

};