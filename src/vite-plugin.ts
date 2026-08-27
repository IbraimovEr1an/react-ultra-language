import type { Plugin } from "vite";
import type { UltraLanguageOptions } from "./types";

const virtualModuleId = "ultra-language-modules";
const resolvedVirtualModuleId = "\0" + virtualModuleId;

export const ultraLanguage = (options: UltraLanguageOptions = {}): Plugin => {
  const dir = options.dir ?? "/src/Language";

  return {
    name: "vite-plugin-react-ultra-language",
    resolveId(id) {
      if (id === virtualModuleId) return resolvedVirtualModuleId;
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        return `export const modules = import.meta.glob('${dir}/*/*.ts');
        export const defaultLang = ${JSON.stringify(options.defaultLang ?? "en")};
        `;
      }
    },
  };
};
