Cedar React defaults to Simplified Chinese (`zh-CN`) and uses a **three-layer internationalization architecture**: modular per-component `zh-CN` fallback slices, tree-shakeable per-locale subpath exports, and dual subtree/global scoping. Importing individual components on demand bundles only that component's own lightweight `zh-CN` slice—never the full locale barrel or unused language packs.

## Architecture and Scope Selection

Choose between subtree scoping (`ConfigProvider`) and global singleton switching based on your rendering architecture:

| Scenario | Recommended Approach | Scope and Inheritance | SSR Concurrency Safety | Tree-Shaking Behavior |
| --- | --- | --- | --- | --- |
| **SSR / RSC Apps (Next.js / Remix / custom SSR)** | Wrap root client layout with `<ConfigProvider locale={...}>` | Scoped to wrapped subtree; supports nested overrides and parent inheritance | **Safe** (isolated per request tree) | Import from `/locale/<lang>` to bundle only required locales |
| **Micro-frontends / Multi-locale Subtrees** | Wrap target container with `<ConfigProvider locale={...}>` | Overrides global and outer providers without mutating sibling subtrees | **Safe** | Bundles only imported language packs |
| **Client-only SPA Global Switching** | `addI18nMessages` + `useLocale` | Module-level singleton notifying components via `useSyncExternalStore` | **Do not call inside SSR requests** | Registers only explicitly imported packs |

## Built-in Language Packs and On-demand Subpaths

Cedar React ships **6 complete built-in language packs**. Prefer importing individual packs from `@cedar-design/ui-react/locale/<lang>` (both standard BCP-47 casing like `/locale/en-US` and lowercase `/locale/en-us` are supported) so unused locales are completely excluded from production bundles:

| Language | Code (BCP-47) | On-demand Subpath (Recommended) | Barrel Named Export | Direction Recommendation |
| --- | --- | --- | --- | --- |
| Simplified Chinese | `zh-CN` | `@cedar-design/ui-react/locale/zh-CN` | `cedarZhCN` | `ltr` (active by default via component slices) |
| English (US) | `en-US` | `@cedar-design/ui-react/locale/en-US` | `cedarEnUS` | `ltr` |
| Traditional Chinese (Taiwan) | `zh-TW` | `@cedar-design/ui-react/locale/zh-TW` | `cedarZhTW` | `ltr` |
| Traditional Chinese (Hong Kong) | `zh-HK` | `@cedar-design/ui-react/locale/zh-HK` | `cedarZhHK` | `ltr` |
| Japanese | `ja-JP` | `@cedar-design/ui-react/locale/ja-JP` | `cedarJaJP` | `ltr` |
| Persian (Farsi) | `fa-IR` | `@cedar-design/ui-react/locale/fa-IR` | `cedarFaIR` | Pair with `dir="rtl"` |

## Subtree Scoped Configuration (Recommended)

Pass a language pack to the `locale` prop of `ConfigProvider` to localize any React component subtree. Nested `ConfigProvider` instances without an explicit `locale` inherit from the nearest ancestor provider and ultimately fall back to the global locale:

```tsx
import { useState } from "react";
import { ConfigProvider } from "@cedar-design/ui-react/config-provider";
import { Date as CDate } from "@cedar-design/ui-react/date";
import { Empty } from "@cedar-design/ui-react/empty";
import { Pagination } from "@cedar-design/ui-react/pagination";
import cedarEnUS from "@cedar-design/ui-react/locale/en-US";
import cedarJaJP from "@cedar-design/ui-react/locale/ja-JP";
import cedarZhCN from "@cedar-design/ui-react/locale/zh-CN";

const packMap = {
  "en-US": cedarEnUS,
  "zh-CN": cedarZhCN,
  "ja-JP": cedarJaJP,
} as const;

export default function LocalizedWorkspace() {
  const [lang] = useState<keyof typeof packMap>("en-US");

  return (
    <ConfigProvider locale={packMap[lang]}>
      <CDate defaultValue="2026-04-08" />
      <Pagination total={120} showTotal showJumper />
      <Empty />
    </ConfigProvider>
  );
}
```

> Tip: Declarative overlays mounted to `document.body` via React Portal (such as `Dialog`, `Drawer`, `Date` popups, and `Tooltip`) remain inside their React Context tree and automatically inherit `locale` and `dir` from their originating `ConfigProvider`. Imperative service calls mounted outside the app tree (such as `Dialog.open`) fall back to the global locale.

## Global Registration and Dynamic Switching

Importing a language pack module does not mutate global state automatically. To switch the global default locale in a client-side SPA, register target packs with `addI18nMessages` first and then activate one with `useLocale` (note: despite the `use` prefix, `useLocale` is a synchronous imperative function rather than a React Hook and can be called during app bootstrap or inside event handlers):

```ts
import { addI18nMessages, getLocale, useLocale } from "@cedar-design/ui-react/locale";
import cedarEnUS from "@cedar-design/ui-react/locale/en-US";
import cedarJaJP from "@cedar-design/ui-react/locale/ja-JP";

// 1. Register one or more language packs on demand
addI18nMessages({
  "en-US": cedarEnUS,
  "ja-JP": cedarJaJP,
});

// 2. Switch the global active locale (all mounted components without a local ConfigProvider.locale re-render automatically)
useLocale("en-US");

// 3. Read the active global locale code (does not reflect local ConfigProvider overrides)
console.log(getLocale()); // "en-US"
```

- **Duplicate protection**: `addI18nMessages(messages, options?)` preserves an existing pack registered under the same key by default; pass `{ overwrite: true }` to replace the entire pack.
- **Unregistered locale guard**: `useLocale(locale)` accepts `"zh-CN"` or any locale previously registered via `addI18nMessages`. Passing an unknown code logs a console warning and keeps the current locale active.

## Customizing Messages and Extending Locales

### Overriding Built-in Messages

To customize specific built-in labels (such as empty-state descriptions, pagination totals, or dialog button text), spread a built-in pack, override the target section, and pass it to `ConfigProvider` or re-register it with `{ overwrite: true }`:

```ts
import { addI18nMessages, useLocale, type CedarLang } from "@cedar-design/ui-react/locale";
import cedarEnUS from "@cedar-design/ui-react/locale/en-US";

const customEnUS: CedarLang = {
  ...cedarEnUS,
  empty: {
    ...cedarEnUS.empty,
    description: "No matching records found",
  },
  pagination: {
    ...cedarEnUS.pagination,
    total: "{0} items in total",
  },
};

addI18nMessages({ "en-US": customEnUS }, { overwrite: true });
useLocale("en-US");
```

### Adding New Locales and Date Library Sync

To add a language beyond the 6 built-in packs (for example Korean `ko-KR` or German `de-DE`), type your pack against `CedarLang` (spreading `cedarEnUS` as a fallback base ensures full type safety across all component sections) and synchronize your date formatting library (such as `dayjs`) alongside UI locale changes:

```ts
import dayjs from "dayjs";
import "dayjs/locale/ko";
import { addI18nMessages, useLocale, type CedarLang } from "@cedar-design/ui-react/locale";
import cedarEnUS from "@cedar-design/ui-react/locale/en-US";

export const customKoKR: CedarLang = {
  ...cedarEnUS,
  locale: "ko-KR",
  empty: { description: "No records available" },
  dialog: { confirmButtonText: "Confirm", cancelButtonText: "Cancel" },
};

export function switchAppLocale(nextLocale: "en-US" | "ko-KR") {
  addI18nMessages({ "en-US": cedarEnUS, "ko-KR": customKoKR });
  useLocale(nextLocale);
  dayjs.locale(nextLocale === "ko-KR" ? "ko" : "en");
}
```

## Reading Direction (RTL) and Server-Side Rendering (SSR)

### RTL Reading Direction Integration

Cedar React decouples **message language (`locale`)** from **reading direction (`dir`)**—switching language packs never flips layout direction implicitly. When rendering right-to-left languages such as Persian (`fa-IR`) or Arabic, set `dir="rtl"` explicitly on `ConfigProvider`:

```tsx
import { Alert } from "@cedar-design/ui-react/alert";
import { ConfigProvider } from "@cedar-design/ui-react/config-provider";
import { Pagination } from "@cedar-design/ui-react/pagination";
import cedarFaIR from "@cedar-design/ui-react/locale/fa-IR";

export function PersianSection() {
  return (
    <ConfigProvider locale={cedarFaIR} dir="rtl">
      <Alert closable status="info">Right-to-left layout scope is active.</Alert>
      <Pagination total={50} showTotal />
    </ConfigProvider>
  );
}
```

### SSR Request Isolation

`addI18nMessages`, `useLocale`, and `getLocale` operate on a **module-level singleton** shared across concurrent requests in the same Node.js process. **Never call `useLocale` inside an SSR request handler** (such as Next.js Server Components, route loaders, or `renderToString` pipelines), as concurrent requests will overwrite one another and cause client hydration mismatches.

In SSR applications, always wrap your root client layout with `<ConfigProvider locale={requestLocale} dir={requestDir}>` and supply the identical pack during client hydration.
