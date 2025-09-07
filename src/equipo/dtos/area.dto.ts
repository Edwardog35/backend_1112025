import { Area } from "../enums/area.enum";
import IntegranteDto from "./integrante.dto";

export default class AreaDTO {

    UxUi: Area.UxUi;
    Frontend: Area.Frontend;
    Backend: Area.Backend;

    constructor(UxUi: Area.UxUi, Frontend: Area.Frontend, Backend: Area.Backend) {
        this.UxUi = UxUi;
        this.Frontend = Frontend;
        this.Backend = Backend;
    };

};