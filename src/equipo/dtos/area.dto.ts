import IntegranteDto from "./integrante.dto";

export default class AreaDTO {

    UxUi: IntegranteDto[] = [];
    Frontend: IntegranteDto[] = [];
    Backend: IntegranteDto[] = [];

    constructor(UxUi: IntegranteDto[] = [], Frontend: IntegranteDto[] = [], Backend: IntegranteDto[] = []) {
        this.UxUi = UxUi;
        this.Frontend = Frontend;
        this.Backend = Backend;
    };

};