type Translations = Record<string, string>;
type ModuleMap = Record<string, () => Promise<{ default: Translations }>>;
type Listener = () => void;

interface UltraLanguageOptions {
  dir?: string;
  defaultLang?: string;
}

export type { Translations, Listener, UltraLanguageOptions, ModuleMap };
