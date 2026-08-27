declare module "ultra-language-modules" {
  import type { Translations } from "./types";
  export const modules: Record<
    string,
    () => Promise<{ default: Translations }>
  >;
}
