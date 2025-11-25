import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { ComponentControl } from '../../interface/ComponentControl';
import { ControlComponent } from '../../model/controlComponent';
import { ControlAction } from '../../model/controlAction';

@Component({
  standalone: true,
  selector: 'lib-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.css']
})
export class InputComponent implements ComponentControl {

  @Input() controlComponent!: ControlComponent;
  @Output() execFnEvent = new EventEmitter<ControlAction>();

  value: any;
  disabled = false;

  onChange: any = () => { };
  onTouched: any = () => { };

  writeValue(obj: any): void {
    this.value = obj;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

}
