Cedar registers and activates Simplified Chinese (`zh-CN`) by default. Built-in locale packs and locale helpers are exported from both the root package and `@cedar-design/ui-react/locale`.

## Register and switch the global language

```ts
import { addI18nMessages, cedarEnUS, getLocale, useLocale } from "@cedar-design/ui-react/locale";

addI18nMessages({ "en-US": cedarEnUS });
useLocale("en-US");
console.log(getLocale()); // "en-US"
```

- **`cedarZhCN` and `cedarEnUS`**: Complete built-in message packs for Simplified Chinese and English. Importing a pack alone does not register or activate it.
- **`addI18nMessages(messages, options?)`**: Registers one or more locale packs. Existing locales with the same key are preserved by default; pass `{ overwrite: true }` to replace an entire locale pack (shallow replacement, not deep merge).
- **`useLocale(locale)`**: Switches the active global locale (despite the `use` prefix, this is an imperative setter function callable during app initialization or inside event handlers, not a React Hook). Only registered locales are accepted; unknown locale keys log a warning and keep the current selection.
- **`getLocale()`**: Returns the active global locale key (it does not reflect scoped `ConfigProvider` overrides).

## Scope a language to a React subtree (`ConfigProvider`)

Pass a complete message pack to `ConfigProvider.locale` to scope translations to a React subtree. Scoped `ConfigProvider` packs take precedence over the global selection, inherit along nested providers when omitted, and fall back to the global locale:

```tsx
import { ConfigProvider } from "@cedar-design/ui-react/config-provider";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import { Empty } from "@cedar-design/ui-react/empty";
import "@cedar-design/ui-react/empty/style";

export default function EnglishPanel() {
  return (
    <ConfigProvider locale={cedarEnUS}>
      <Empty />
    </ConfigProvider>
  );
}
```

## Server-side rendering (SSR) and internal boundaries

- **Per-request SSR isolation**: Global locale state (`useLocale` / `getLocale`) is a module singleton shared across all React roots and concurrent server requests within the same loaded module instance. **Never mutate global locale state per SSR request**; wrap each server-rendered tree in `<ConfigProvider locale={requestLocale}>` and hydrate with the same pack on the client.
- **Internal hook boundary**: `useI18n` is an internal component helper supporting dot-separated keys and `{0}` positional placeholders (falling back to the key string when missing); it is not intended as a general-purpose application i18n framework.
