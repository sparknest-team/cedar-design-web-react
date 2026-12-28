## API

Import `Map`, `MapSelect`, and their types from `@cedar-design/ui-react/map`, and load `@cedar-design/ui-react/map/style` for component styles.

Device geolocation resolves and proposes the detected coordinates and address even when the underlying SDK does not emit a synchronous movement event; the controlled owner decides whether to accept the proposal.

Changing `enableGisSearch` clears current suggestions while keeping the search text and active map instance; pending GIS and explicit SDK search results as well as unfinished place selections are discarded so the next input uses the new provider.

### Map Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled address and coordinate model object. | `MapValue` (`Record<string, unknown>`, required) | - |
| `defaultValue` | Fallback defaults for missing initial coordinates or fields. | `MapValue` | - |
| `valueKeyScope` | Restricts which POI fields are read and updated (`longitude`, `latitude`, `address`, `name`, `adcode`, `countryCode`, `city`, `country` by default). | `MapPoiKeys[]` | - |
| `valueKeyAlias` | Maps canonical POI keys to custom application property names. | `Partial<Record<MapPoiKeys, string>>` | - |
| `mapType` | Selects the map provider (`isInternational` automatically resolves to `'google'`). | `'amaps' \| 'google' \| 'qqmaps'` | `'qqmaps'` |
| `sdk` | Explicit map SDK adapter implementing the runtime map and search contract. | `MapSdk` | - |
| `basePath` | Base service path prefix for default geocoding requests. | `string` | `'/pe/powerpro'` |
| `isInternational` | Enables international mode and overseas fallback coordinates. | `boolean` | `false` |
| `geocoderUrl` | Custom endpoint URL for reverse geocoding. | `string` | - |
| `geocoderHandler` | Custom reverse-geocoding handler `(longitude, latitude) => MapGeocoderResult \| Promise<MapGeocoderResult>`. | `MapGeocoderHandler` | - |
| `enableGisSearch` | Enables GIS place search suggestions. | `boolean` | `false` |
| `driver` | Request driver forwarded to the SDK `SearchService`. | `unknown` | - |
| `fetch` | `{ get, post }` HTTP adapter for address lookup and reverse geocoding. | `MapFetch` | - |
| `showMapTips` | Shows or hides map helper tips. | `boolean` | `true` |
| `showName` | Displays place POI names alongside addresses. | `boolean` | `false` |
| `showLocateMeButton` | Shows the device geolocation action button. | `boolean` | `false` |
| `showEditAddressButton` | Shows the manual edit-address action button. | `boolean` | `false` |
| `popupContainer` | Mount container for inline address-editing popups. | `PopupContainer` | - |

### Map Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: MapValue) => void` | Proposes an updated model object with scoped changes merged in. |
| `onChange` | `(changes: MapValue, full: MapValue) => void` | Reports the scoped `changes` record and the `full` geocoded result. |
| `onInit` | `(initial: MapValue, completed: MapValue) => void` | Fires once map initialization completes. |
| `onError` | `(error: unknown) => void` | Reports SDK initialization, search, geolocation, or geocoding errors. |
| `onLoadingAddress` | `() => void` | Fires when reverse-geocoding address resolution starts. |
| `onLoadedAddress` | `() => void` | Fires when reverse-geocoding address resolution finishes. |

### Map Methods

`ref` (`MapInstance`, `HTMLDivElement`) points to the map root `div` element.

### MapSelect Props

Use `Map.Select` or `MapSelect` to pick an address inside a modal map picker. In addition to all `Map` props, it supports the props below. `MapSelect` passes `valueKeyScope` and `valueKeyAlias` into its map editor; initialization uses that scope, and confirming an edited address preserves model fields outside the scope.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `disabled` | Disables opening or editing the map selector. | `boolean` | `false` |
| `clearable` | Shows a clear button to reset the selected address. | `boolean` | `false` |
| `mapStyle` | Inline style applied to the map viewport inside the picker dialog. | `CSSProperties` | `{ height: '300px' }` |
| `popupContainer` | Mount container for the picker `Dialog`. | `DialogProps['popupContainer']` | - |

### MapSelect Events

In addition to all `Map` callbacks (`onValueChange`, `onChange`, `onInit`, `onError`, `onLoadingAddress`, `onLoadedAddress`), `MapSelect` supports:

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClear` | `() => void` | Fires when the clear control resets the selected address. |

### MapSelect Methods

`ref` (`MapSelectInstance`, `HTMLDivElement`) points to the root `div` element of `MapSelect`.

## Types

```ts
import {
  MapSelect,
  Map,
  type MapEmits,
  type MapFetch,
  type MapGeocoderHandler,
  type MapGeocoderResult,
  type MapInstance,
  type MapModelValue,
  type MapPoiKeys,
  type MapProps,
  type MapSdk,
  type MapSdkLngLat,
  type MapSdkMap,
  type MapSdkMapOptions,
  type MapSdkSearchCompletion,
  type MapSdkSearchOptions,
  type MapSdkSearchService,
  type MapSelectEmits,
  type MapSelectInstance,
  type MapSelectProps,
} from '@cedar-design/ui-react'
```

```ts
export type MapInstance = HTMLDivElement
export type MapSelectInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                        | Default / condition               | Affected styles       |
| ----------------------------------------------- | --------------------------------- | --------------------- |
| `--c-map-locate-me-background-color`            | `var(--c-sys-color-surface-default)`         | `background`          |
| `--c-map-locate-me-bottom`                      | `var(--c-spacing-10)`             | `bottom`              |
| `--c-map-locate-me-icon-size`                   | `18px`                            | `height`, `width`     |
| `--c-map-locate-me-left`                        | `var(--c-sys-space-5)`            | `left`                |
| `--c-map-locate-me-shadow-blur`                 | `var(--c-sys-space-2)`            | `box-shadow`          |
| `--c-map-locate-me-shadow-color`                | `var(--c-gray-10)`                | `box-shadow`          |
| `--c-map-locate-me-size`                        | `var(--c-size-6)`                 | `height`, `width`     |
| `--c-map-poi-address-color`                     | `var(--c-sys-color-content-tertiary)`           | `color`, `stroke`     |
| `--c-map-poi-address-font-size`                 | `var(--c-sys-font-size-xs)`       | `font-size`           |
| `--c-map-poi-background-color`                  | `var(--c-gray-10)`                | `background-color`    |
| `--c-map-poi-border-radius`                     | `var(--c-size-25)`                | `border-radius`       |
| `--c-map-poi-edit-margin-left`                  | `var(--c-sys-space-2)`            | `margin-inline-start` |
| `--c-map-poi-name-color`                        | `var(--c-color-white)`            | `color`               |
| `--c-map-poi-name-font-size`                    | `var(--c-sys-font-size-md)`       | `font-size`           |
| `--c-map-poi-padding-horizontal`                | `var(--c-sys-space-8)`            | `padding`             |
| `--c-map-poi-padding-vertical`                  | `var(--c-spacing-5)`              | `padding`             |
| `--c-map-poi-translate-y`                       | `-7px`                            | `transform`           |
| `--c-map-position-current-right`                | `var(--c-size-10)`                | `right`               |
| `--c-map-position-current-size`                 | `var(--c-size-6)`                 | `height`, `width`     |
| `--c-map-position-current-top`                  | `var(--c-size-25)`                | `top`                 |
| `--c-map-position-dot-margin-left`              | `calc(-1 * var(--c-sys-space-5))` | `margin-left`         |
| `--c-map-position-dot-margin-top`               | `calc(-1 * var(--c-size-6))`      | `margin-top`          |
| `--c-map-position-dot-size`                     | `var(--c-size-6)`                 | `height`, `width`     |
| `--c-map-search-box-padding-horizontal`         | `var(--c-sys-space-5)`            | `padding`             |
| `--c-map-search-box-padding-vertical`           | `7px`                             | `padding`             |
| `--c-map-search-empty-padding`                  | `var(--c-sys-space-7)`            | `padding`             |
| `--c-map-search-item-address-color`             | `var(--c-sys-color-content-tertiary)`           | `color`               |
| `--c-map-search-item-name-color`                | `var(--c-sys-color-content-primary)`           | `color`               |
| `--c-map-search-item-padding-horizontal`        | `var(--c-sys-space-5)`            | `padding`             |
| `--c-map-search-item-padding-vertical`          | `var(--c-sys-space-4)`            | `padding`             |
| `--c-map-search-item-background-color-selected` | `var(--c-sys-color-surface-muted)`           | `background-color`    |
| `--c-map-search-margin`                         | `var(--c-sys-space-8)`            | `margin`              |
| `--c-map-search-width`                          | `230px`                           | `width`               |
| `--c-map-tips-color`                            | `var(--c-sys-color-content-tertiary)`           | `color`               |
| `--c-map-tips-padding-vertical`                 | `var(--c-spacing-5)`              | `padding`             |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-map-locate-me-icon-size: 18px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
