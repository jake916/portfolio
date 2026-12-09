declare namespace JSX {
  type Element = any;
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}

declare module "react" {
  export type CSSProperties = {
    [key: string]: string | number | undefined;
  };
  export type ReactNode = any;
  export function useState<T>(initialState: T | (() => T)): [T, (value: T | ((prev: T) => T)) => void];
  export function useEffect(effect: () => void | (() => void), deps?: readonly any[]): void;
  export function useRef<T>(initialValue: T): { current: T };
  export function useMemo<T>(factory: () => T, deps: readonly any[]): T;
  export function useCallback<T extends (...args: any[]) => any>(callback: T, deps: readonly any[]): T;
  export function useSyncExternalStore<T>(
    subscribe: (onStoreChange: () => void) => () => void,
    getSnapshot: () => T,
    getServerSnapshot?: () => T
  ): T;
  const React: any;
  export default React;
}

declare module "react/jsx-runtime" {
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: any;
}

declare module "react/jsx-dev-runtime" {
  export const jsxDEV: any;
  export const Fragment: any;
}

declare module "framer" {
  export const ControlType: {
    readonly String: "string";
    readonly Number: "number";
    readonly Boolean: "boolean";
    readonly Color: "color";
    readonly Enum: "enum";
    readonly Array: "array";
    readonly Object: "object";
    readonly Font: "font";
    readonly Image: "image";
    readonly File: "file";
    readonly ComponentInstance: "componentInstance";
    readonly EventHandler: "eventHandler";
    readonly Transition: "transition";
  };
  export function addPropertyControls(component: any, controls: Record<string, any>): void;
}

