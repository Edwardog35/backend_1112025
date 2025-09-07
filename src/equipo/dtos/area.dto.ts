import { ApiProperty } from "@nestjs/swagger";
import { Area } from "../enums/area.enum";

export default class AreaDTO {

    @ApiProperty({ description: "Area Ux/Ui" })
    UxUi: Area.UxUi;

    @ApiProperty({ description: "Area Frontend" })
    Frontend: Area.Frontend;

    @ApiProperty({ description: "Area Backend" })
    Backend: Area.Backend;

    constructor(UxUi: Area.UxUi, Frontend: Area.Frontend, Backend: Area.Backend) {
        this.UxUi = UxUi;
        this.Frontend = Frontend;
        this.Backend = Backend;
    };

};