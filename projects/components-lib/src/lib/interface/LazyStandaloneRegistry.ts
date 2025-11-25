import { Type } from "@angular/core";

export interface LazyStandaloneRegistry {
    [key: string]: {
        versions: {
            [number: number]: { loadComponent: () => Promise<Type<any>> }
        }
    };
}
