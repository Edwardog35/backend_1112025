import Integrante from "../models/integrante.model";

export default class AreaDTO {

    UxUi: Integrante[] = [];
    Frontend: Integrante[] = [];
    Backend: Integrante[] = [];

    constructor(UxUi: Integrante[] = [], Frontend: Integrante[] = [], Backend: Integrante[] = []) {
        this.UxUi = UxUi;
        this.Frontend = Frontend;
        this.Backend = Backend;
    };

};