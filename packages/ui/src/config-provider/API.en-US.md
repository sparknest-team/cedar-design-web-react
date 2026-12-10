## ConfigProvider API

Import `ConfigProvider`, `ConfigProviderProps`, `ConfigProviderInstance`, and `ConfigProviderSlots` from `@cedar-design/ui-react/config-provider`. `ConfigProvider` supplies Cedar settings to its React subtree using a wrapper `div` whose default `display` is `contents`.

### ConfigProvider Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | Default component size for the subtree; unspecified settings inherit from any enclosing `ConfigProvider`. |
| `prefixCls` | `string` | `'c'` | CSS class prefix for Cedar components; inherits enclosing configuration when omitted. |
| `locale` | `CedarLang` | - | Local Cedar language pack; inherits enclosing configuration when omitted. |
| `dir` | `'ltr' \| 'rtl'` | - | Sets `ltr` or `rtl` direction on the wrapper and contributes to popup reading direction. |
| `global` | `boolean` | `false` | Allows a nested provider to publish settings to siblings within the same outer provider scope. Pass server-rendered initial settings directly to the outermost provider. |
| `updateAtScroll` | `boolean` | `false` | Default setting for repositioning popups on scroll. |
| `scrollToClose` | `boolean` | `false` | Default setting for dismissing popups on scroll. |

### Render Props

`children`, `renderEmpty`, and `loading` together form `ConfigProviderSlots`.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | React subtree receiving the configuration. |
| `renderEmpty` | `(scope: { component: string }) => ReactNode` | Custom empty-state renderer receiving `{ component }`. |
| `loading` | `ReactNode` | Custom default loading indicator node. |

### Ref

`ref` (`ConfigProviderInstance`, `HTMLDivElement`) refers to the wrapper `div` element (`display: contents` by default).
