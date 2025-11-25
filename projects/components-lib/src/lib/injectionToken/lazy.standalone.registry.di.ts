import { InjectionToken } from "@angular/core";
import { LazyStandaloneRegistry } from "../interface/LazyStandaloneRegistry";

export const LAZY_COMPONENT_MAP = new InjectionToken<LazyStandaloneRegistry>('LAZY_COMPONENT_MAP');