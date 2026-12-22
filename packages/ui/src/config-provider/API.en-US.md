## API

Import `ConfigProvider`, `ConfigProviderProps`, `ConfigProviderInstance`, and `ConfigProviderSlots` from `@cedar-design/ui-react/config-provider`. `ConfigProvider` supplies Cedar settings to its React subtree using a wrapper `div` whose default `display` is `contents`.

### ConfigProvider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `size` | Default component size for the subtree; unspecified settings inherit from any enclosing `ConfigProvider`. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `prefixCls` | CSS class prefix for Cedar components; inherits enclosing configuration when omitted. | `string` | `'c'` |
| `locale` | Local Cedar language pack; inherits enclosing configuration when omitted. | `CedarLang` | - |
| `dir` | Sets `ltr` or `rtl` direction on the wrapper and contributes to popup reading direction. | `'ltr' \| 'rtl'` | - |
| `global` | Allows a nested provider to publish settings to siblings within the same outer provider scope. Pass server-rendered initial settings directly to the outermost provider. | `boolean` | `false` |
| `updateAtScroll` | Default setting for repositioning popups on scroll. | `boolean` | `false` |
| `scrollToClose` | Default setting for dismissing popups on scroll. | `boolean` | `false` |

### ConfigProvider Slots

`children`, `renderEmpty`, and `loading` together form `ConfigProviderSlots`.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | React subtree receiving the configuration. |
| `renderEmpty` | `(scope: { component: string }) => ReactNode` | Custom empty-state renderer receiving `{ component }`. |
| `loading` | `ReactNode` | Custom default loading indicator node. |

### ConfigProvider Methods

`ref` (`ConfigProviderInstance`, `HTMLDivElement`) refers to the wrapper `div` element (`display: contents` by default).

## Types

```ts
import {
  ConfigProvider,
  type ConfigProviderInstance,
  type ConfigProviderProps,
  type ConfigProviderSlots,
} from '@cedar-design/ui-react'
```

```ts
export type ConfigProviderInstance = HTMLDivElement
```

## Reading direction

Use `<ConfigProvider dir="rtl">` to scope right-to-left (RTL) layout to a subtree. Omit `dir` to inherit from an enclosing `ConfigProvider`, or nest `<ConfigProvider dir="ltr">` for a local LTR override. Native DOM `dir` containers are also respected when resolving component and popup direction. `ConfigProvider` renders a `display: contents` wrapper `div` to carry `dir` to descendants without introducing an extra layout box—place it in an HTML context where a `div` is valid. It never mutates the global `document` direction. Placement APIs that explicitly name physical `left` or `right` sides retain their physical meaning.

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
