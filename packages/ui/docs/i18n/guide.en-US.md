## Choose a language

### Scope the language to a React tree

Import `cedarEnUS` or `cedarZhCN` from `@cedar-design/ui-react/locale` and pass the complete message pack to `ConfigProvider.locale`. Descendants inherit the closest configured pack, then fall back to the global language. The example changes the accessible name of the alert’s built-in close button.

### Set a browser-wide default

Start with `addI18nMessages({ "en-US": cedarEnUS })`, then call `useLocale("en-US")` from `@cedar-design/ui-react/locale` during client initialization or an event. Simplified Chinese is initially registered and active. `getLocale()` reports the global selection. Pass `{ overwrite: true }` to `addI18nMessages` to replace a previously registered pack.

### Render on the server

Use a `ConfigProvider` with the request’s language pack for server rendering and hydration. The global locale is shared across React roots using the same loaded module.
