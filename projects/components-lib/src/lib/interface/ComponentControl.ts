import { ControlValueAccessor } from "@angular/forms";
import { ControlComponent } from "../model/controlComponent";
import { ControlAction } from "../model/controlAction";
import { EventEmitter } from "@angular/core";

export interface ComponentControl extends ControlValueAccessor {

    controlComponent: ControlComponent;
    execFnEvent?: EventEmitter<ControlAction>;

}