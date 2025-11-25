import { ComponentRef, createComponent, EnvironmentInjector, Inject, Injectable, Injector, NgModuleRef, Type } from '@angular/core';
import { LazyStandaloneRegistry } from '../interface/LazyStandaloneRegistry';
import { LAZY_COMPONENT_MAP } from '../injectionToken/lazy.standalone.registry.di';
import { ComponentControl } from '../interface/ComponentControl';

@Injectable({
  providedIn: 'root'
})
export class LoadComponentsService {

  constructor(
    private envInjector: EnvironmentInjector,
    @Inject(LAZY_COMPONENT_MAP) private componentMapRegistry: LazyStandaloneRegistry | null
  ) { }

  public async builder(
    type: string,
    version: number
  ): Promise<Type<ComponentControl> | undefined> {

    const registry = this.componentMapRegistry;

    if (!registry) {
      console.error(`Component map registry is not initialized.`);
      return;
    }

    const componentMeta = registry[type];

    if (!componentMeta) {
      console.error(`Component '${type}' not found in registry.`);
      return;
    }

    const versionEntry = componentMeta.versions[version];

    if (!versionEntry) {
      console.error(
        `Version '${version}' for component '${type}' is not registered.`
      );
      return;
    }

    let componentType: Type<any>;

    try {
      componentType = await versionEntry.loadComponent();
    } catch (err) {
      console.error(`Failed loading component ${type} v${version}`, err);
      return;
    }

    if (!componentType) {
      console.error(
        `Component '${type}' v${version} did not export a valid Angular component.`
      );
      return;
    }

    console.log(`Component ${type} (v${version}) successfully loaded.`);

    return componentType;
  }

}
