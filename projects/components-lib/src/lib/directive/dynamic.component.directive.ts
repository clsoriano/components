import { ControlContainer, FormControl, FormGroup, NgControl } from "@angular/forms";
import { AfterContentInit, ComponentRef, Directive, EventEmitter, Host, Injector, Input, Optional, Output, SkipSelf, ViewContainerRef } from "@angular/core";
import { ControlComponent } from "../model/controlComponent";
import { ControlAction } from "../model/controlAction";
import { ComponentControl } from "../interface/ComponentControl";
import { LoadComponentsService } from "../service";
import { MatFormFieldControl } from "@angular/material/types/_form-field-control-chunk";

@Directive({
    selector: '[dynamicComponent]',
    providers: [{ provide: MatFormFieldControl, useExisting: DynamicComponentDirective }]
})
export class DynamicComponentDirective extends NgControl implements AfterContentInit {

    static nextId = 0;

    _control!: FormControl;

    component!: ComponentRef<any>;

    @Input()
    formGroupParent!: FormGroup;

    @Input()
    controlComponent!: ControlComponent;

    @Output('ngModelChange')
    update = new EventEmitter();

    @Output()
    execFnEvent = new EventEmitter<ControlAction>();

    constructor(
        @Optional() @Host() @SkipSelf() private parent: ControlContainer,
        private viewContainerRef: ViewContainerRef,
        private loadComponentsService: LoadComponentsService
    ) {
        super();
    }

    ngAfterContentInit(): void {
        this.lazyLoadComponent();
    }

    async lazyLoadComponent(): Promise<void> {

        let { value, name, type, version } = this.controlComponent || {};
        let controlValue = this.formGroupParent?.get(name)?.value || value;

        if (!type) {
            console.error('In inputElement property Type is not defined');
            return;
        }

        if (!version) {
            console.error(`The version is not set for the component ${name}`);
            return;
        }

        let component = await this.loadComponentsService.builder(type, version);

        if (!component) {
            console.warn(`Error loading component: ${name}`);
            return;
        }

        this.viewContainerRef.clear();

        const injector = Injector.create({
            providers: [
                {
                    provide: NgControl,
                    useValue: this
                }
            ]
        });

        this.component = this.viewContainerRef.createComponent<ComponentControl>(component, { injector });

        this.name = name;
        this.component.instance.controlComponent = this.controlComponent;
        this.component.instance.value = controlValue;
        this.component.instance.execFnEvent = this.execFnEvent;

        if (this.valueAccessor && this.formDirective) this._control = this.formDirective.addControl(this);

    }

    override viewToModelUpdate(newValue: any): void {
        this.update.emit(newValue);
    }

    override get control(): FormControl {
        return this._control;
    }

    get formDirective(): any { return this.parent ? this.parent.formDirective : null; }
}