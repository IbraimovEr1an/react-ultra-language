# react-ultra-language

A lightweight language/i18n management library for React + Vite projects. Add new languages just by creating a new folder — no config changes needed.

## Installation

```bash
npm install react-ultra-language
```

## Setup

Add the Vite plugin to your `vite.config.ts`:

```typescript
import { defineConfig } from "vite";
import { ultraLanguage } from "react-ultra-language/vite";

export default defineConfig({
  plugins: [
    ultraLanguage({
      Dir: "/src/Language",
    }),
  ],
});
```

## Folder structure

Inside your `Language` directory, create one folder per language. Each language folder should contain the same set of `.ts` files — one per page/section:

```
src/Language/
├── en/
│   ├── home.ts
│   ├── about.ts
│   └── common.ts
├── uz/
│   ├── home.ts
│   ├── about.ts
│   └── common.ts
└── ru/
    ├── home.ts
    ├── about.ts
    └── common.ts
```

Example `src/Language/en/home.ts`:

```typescript
export default {
  title: "Welcome",
  subtitle: "This is the home page",
};
```

Example `src/Language/uz/home.ts`:

```typescript
export default {
  title: "Xush kelibsiz",
  subtitle: "Bu bosh sahifa",
};
```

## Usage

Call `useLanguage("<filename>")` with the file name (without extension) matching the page you're on:

```tsx
import { useLanguage } from "react-ultra-language";

function Home() {
  const { ready, t, lang, setLang } = useLanguage("home");

  if (!ready) return <div>Loading...</div>;

  return (
    <div>
      <h1>{t.title}</h1>
      <p>{t.subtitle}</p>

      <button onClick={() => setLang("uz")}>UZ</button>
      <button onClick={() => setLang("en")}>EN</button>

      <p>Current language: {lang}</p>
    </div>
  );
}
```

## API

| Return value | Description                                                                 |
| ------------ | --------------------------------------------------------------------------- |
| `ready`      | `boolean` — whether translations for the current page have finished loading |
| `t`          | Translation object for the requested file, matching its exported shape      |
| `lang`       | Currently active language code                                              |
| `setLang`    | Function to switch the active language                                      |

## Adding a new language

1. Create a new folder inside `src/Language/` named with the language code (e.g. `ru/`, `fr/`).
2. Add a `.ts` file for every page that already exists in the other language folders, using the same file names.
3. That's it — no plugin or code changes required.

## License

ISC
# react-ultra-language
