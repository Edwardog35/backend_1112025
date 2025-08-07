import IntegranteDTO from "./integrante.dto";

export default class AreaDTO {

    UxUi: IntegranteDTO[] = [];
    Frontend: IntegranteDTO[] = [];
    Backend: IntegranteDTO[] = [];

    constructor(UxUi: IntegranteDTO[] = [], Frontend: IntegranteDTO[] = [], Backend: IntegranteDTO[] = []) {
        this.UxUi = UxUi;
        this.Frontend = Frontend;
        this.Backend = Backend;
    };

};