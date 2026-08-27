import { useEffect, useSyncExternalStore } from "react";
import { getLang, getPage, loadPage, setLang, subscribe } from "./store";

export const useLanguage = (page: string) => {
  const lang = useSyncExternalStore(subscribe, getLang);
  const ready = useSyncExternalStore(
    subscribe,
    () => getPage(page) !== undefined,
  );

  useEffect(() => {
    loadPage(page);
  }, [page, lang]);

  const t = (key: string, vars?: Record<string, string | number>): string => {
    const dict = getPage(page) ?? {};
    let txt = dict[key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        txt = txt.replace(`{${k}}`, String(v));
      }
    }
    return txt;
  };

  return { t, ready, lang, setLang };
};
