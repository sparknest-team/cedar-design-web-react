## Map API

Import `Map`, `MapSelect`, and their types from `@cedar-design/ui-react/map`, and load `@cedar-design/ui-react/map/style` for component styles.

Device geolocation resolves and proposes the detected coordinates and address even when the underlying SDK does not emit a synchronous movement event; the controlled owner decides whether to accept the proposal.

Changing `enableGisSearch` clears current suggestions while keeping the search text and active map instance; pending GIS and explicit SDK search results as well as unfinished place selections are discarded so the next input uses the new provider.

### Map Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `MapValue` (`Record<string, unknown>`, required) | - | Controlled address and coordinate model object. |
| `defaultValue` | `MapValue` | - | Fallback defaults for missing initial coordinates or fields. |
| `valueKeyScope` | `MapPoiKeys[]` | - | Restricts which POI fields are read and updated (`longitude`, `latitude`, `address`, `name`, `adcode`, `countryCode`, `city`, `country` by default). |
| `valueKeyAlias` | `Partial<Record<MapPoiKeys, string>>` | - | Maps canonical POI keys to custom application property names. |
| `mapType` | `'amaps' \| 'google' \| 'qqmaps'` | `'qqmaps'` | Selects the map provider (`isInternational` automatically resolves to `'google'`). |
| `sdk` | `MapSdk` | - | Explicit map SDK adapter implementing the runtime map and search contract. |
| `basePath` | `string` | `'/pe/powerpro'` | Base service path prefix for default geocoding requests. |
| `isInternational` | `boolean` | `false` | Enables international mode and overseas fallback coordinates. |
| `geocoderUrl` | `string` | - | Custom endpoint URL for reverse geocoding. |
| `geocoderHandler` | `MapGeocoderHandler` | - | Custom reverse-geocoding handler `(longitude, latitude) => MapGeocoderResult \| Promise<MapGeocoderResult>`. |
| `enableGisSearch` | `boolean` | `false` | Enables GIS place search suggestions. |
| `driver` | `unknown` | - | Request driver forwarded to the SDK `SearchService`. |
| `fetch` | `MapFetch` | - | `{ get, post }` HTTP adapter for address lookup and reverse geocoding. |
| `showMapTips` | `boolean` | `true` | Shows or hides map helper tips. |
| `showName` | `boolean` | `false` | Displays place POI names alongside addresses. |
| `showLocateMeButton` | `boolean` | `false` | Shows the device geolocation action button. |
| `showEditAddressButton` | `boolean` | `false` | Shows the manual edit-address action button. |
| `popupContainer` | `PopupContainer` | - | Mount container for inline address-editing popups. |

### Map Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: MapValue) => void` | Proposes an updated model object with scoped changes merged in. |
| `onChange` | `(changes: MapValue, full: MapValue) => void` | Reports the scoped `changes` record and the `full` geocoded result. |
| `onInit` | `(initial: MapValue, completed: MapValue) => void` | Fires once map initialization completes. |
| `onError` | `(error: unknown) => void` | Reports SDK initialization, search, geolocation, or geocoding errors. |
| `onLoadingAddress` | `() => void` | Fires when reverse-geocoding address resolution starts. |
| `onLoadedAddress` | `() => void` | Fires when reverse-geocoding address resolution finishes. |

### Map Ref

`ref` (`MapInstance`, `HTMLDivElement`) points to the map root `div` element.

### MapSelect Props

Use `Map.Select` or `MapSelect` to pick an address inside a modal map picker. In addition to all `Map` props, it supports the props below. `MapSelect` passes `valueKeyScope` and `valueKeyAlias` into its map editor; initialization uses that scope, and confirming an edited address preserves model fields outside the scope.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Disables opening or editing the map selector. |
| `clearable` | `boolean` | `false` | Shows a clear button to reset the selected address. |
| `mapStyle` | `CSSProperties` | `{ height: '300px' }` | Inline style applied to the map viewport inside the picker dialog. |
| `popupContainer` | `DialogProps['popupContainer']` | - | Mount container for the picker `Dialog`. |

### MapSelect Event Callbacks

In addition to all `Map` callbacks (`onValueChange`, `onChange`, `onInit`, `onError`, `onLoadingAddress`, `onLoadedAddress`), `MapSelect` supports:

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClear` | `() => void` | Fires when the clear control resets the selected address. |

### MapSelect Ref

`ref` (`MapSelectInstance`, `HTMLDivElement`) points to the root `div` element of `MapSelect`.
