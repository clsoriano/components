import { LazyStandaloneRegistry } from "../interface/LazyStandaloneRegistry";

export const LAZY_COMPONENT_MAP_REGISTER: LazyStandaloneRegistry = {
    "input": {
        versions: {
            1: {
                loadComponent: () =>
                    import("./input/input.component").then(
                        m => m.InputComponent
                    )
            }
        }
    },
};