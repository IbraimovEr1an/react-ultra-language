import type { Listener, ModuleMap, Translations } from "./types";

let Language = "en";
const listeners = new Set<Listener>();
let Modules: Promise<ModuleMap> | null = null;

const cache: Record<string, Translations> = {};
const padding: Record<string, Promise<Translations>> = {};

const getLang = (): string => Language;
const notify = (): void => listeners.forEach((l) => l());

const getModules = (): Promise<ModuleMap> => {
  if (!Modules) {
    Modules = import(/* @vite-ignore */ "ultra-language-modules").then(
      (m: any) => {
        Language = m.defaultLang ?? "en";
        return m.modules;
      },
    );
  }
  return Modules;
};

const subscribe = (callback: Listener): Listener => {
  listeners.add(callback);
  return () => listeners.delete(callback);
};

const setLang = (lang: string): void => {
  if (lang === Language) return;

  for (const key of Object.keys(cache)) delete cache[key];
  for (const key of Object.keys(padding)) delete padding[key];

  Language = lang;
  notify();
};

const loadPage = async (page: string): Promise<Translations> => {
  if (cache[page]) return Promise.resolve(cache[page]);
  const pending = padding[page];
  if (pending) return pending;

  const modules = await getModules();
  const requestLang = Language;

  const __dirname = `/${requestLang}/${page}.ts`;
  const key = Object.keys(modules).find((k) => k.includes(__dirname));

  if (!key) {
    const txt = `[react-ultra-language] not found: Language/${requestLang}/${page}.ts`;
    console.warn(txt);
    return Promise.resolve({});
  }

  const promise = (modules[key]() as Promise<{ default: Translations }>).then(
    (m) => {
      delete padding[page];
      if (Language !== requestLang) return m.default;
      cache[page] = m.default;
      notify();
      return m.default;
    },
  );

  padding[page] = promise;
  return promise;
};

const getPage = (page: string): Translations | undefined => cache[page];

export { subscribe, getLang, setLang, loadPage, getPage };
