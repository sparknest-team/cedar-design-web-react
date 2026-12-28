## API

通过 `@cedar-design/ui-react/map` 导入 `Map`、`MapSelect` 及相关类型，并加载 `@cedar-design/ui-react/map/style` 使用组件样式。

设备定位取得坐标后会解析地址并提议更新模型，即使底层地图 SDK 在设置中心点时没有同步发出移动事件也能完成；受控值由应用父级决定是否采纳。

动态切换 `enableGisSearch` 会清除当前候选列表，同时保留已输入的搜索文字和当前地图实例；上一配置仍在等待中的 GIS 推荐、显式 SDK 搜索结果和未完成的地点选择都会失效，下一次输入将使用新的搜索服务。

### Map Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控地址与经纬度模型对象。 | `MapValue`（`Record<string, unknown>`，必填） | - |
| `defaultValue` | 初始化缺省经纬度等字段时使用的回退默认值对象。 | `MapValue` | - |
| `valueKeyScope` | 限定需要读取和回写更新的 POI 字段范围（默认包含 `longitude`、`latitude`、`address`、`name`、`adcode`、`countryCode`、`city`、`country`）。 | `MapPoiKeys[]` | - |
| `valueKeyAlias` | 将标准 POI 字段名映射为业务模型中的自定义键名。 | `Partial<Record<MapPoiKeys, string>>` | - |
| `mapType` | 选择地图服务类型（开启 `isInternational` 时自动使用 `'google'`）。 | `'amaps' \| 'google' \| 'qqmaps'` | `'qqmaps'` |
| `sdk` | 显式注入实现地图运行时契约的地图 SDK 适配器对象。 | `MapSdk` | - |
| `basePath` | 默认逆地理编码与 SDK 服务基础路径前缀。 | `string` | `'/pe/powerpro'` |
| `isInternational` | 是否启用国际版地图与海外默认中心坐标。 | `boolean` | `false` |
| `geocoderUrl` | 自定义逆地理编码接口请求地址。 | `string` | - |
| `geocoderHandler` | 自定义逆地理编码解析函数 `(longitude, latitude) => MapGeocoderResult \| Promise<MapGeocoderResult>`。 | `MapGeocoderHandler` | - |
| `enableGisSearch` | 是否启用 GIS 搜索推荐服务。 | `boolean` | `false` |
| `driver` | 透传给地图 `SearchService` 的底层驱动对象。 | `unknown` | - |
| `fetch` | 为地址查询和逆地理编码提供 `{ get, post }` 请求适配器。 | `MapFetch` | - |
| `showMapTips` | 是否显示地图顶部提示信息。 | `boolean` | `true` |
| `showName` | 是否展示地点 POI 名称。 | `boolean` | `false` |
| `showLocateMeButton` | 是否显示“定位到当前位置”按钮。 | `boolean` | `false` |
| `showEditAddressButton` | 是否显示手动编辑地址入口。 | `boolean` | `false` |
| `popupContainer` | 编辑地址确认浮层的挂载容器。 | `PopupContainer` | - |

### Map Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: MapValue) => void` | 地图选点、搜索或定位产生新的完整建议模型时触发。 |
| `onChange` | `(changes: MapValue, full: MapValue) => void` | 地址或坐标变化时触发，分别提供 `valueKeyScope` 范围内的变更字段对象与完整解析结果。 |
| `onInit` | `(initial: MapValue, completed: MapValue) => void` | 地图会话初始化完成时触发。 |
| `onError` | `(error: unknown) => void` | SDK 初始化、搜索、定位或逆地理编码失败时触发。 |
| `onLoadingAddress` | `() => void` | 开始解析加载地址信息时触发。 |
| `onLoadedAddress` | `() => void` | 地址信息解析完成时触发。 |

### Map Methods

`ref`（类型 `MapInstance`，即 `HTMLDivElement`）指向地图组件根 `div` 元素。

### MapSelect Props

可通过 `Map.Select` 或 `MapSelect` 使用弹层式地图地址选择器。除继承 `Map` 的全部属性外，还支持以下属性。`MapSelect` 会将 `valueKeyScope` 和 `valueKeyAlias` 传入内部地图编辑器，初始化遵循该字段范围，确认编辑后完整保留范围之外的业务模型字段。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `disabled` | 是否禁用地址选择器触发与编辑。 | `boolean` | `false` |
| `clearable` | 是否允许一键清空已选地址信息。 | `boolean` | `false` |
| `mapStyle` | 弹层内地图视图区域的样式。 | `CSSProperties` | `{ height: '300px' }` |
| `popupContainer` | 选址弹窗对话框的挂载容器。 | `DialogProps['popupContainer']` | - |

### MapSelect Events

除继承 `Map` 的全部事件回调（`onValueChange`、`onChange`、`onInit`、`onError`、`onLoadingAddress`、`onLoadedAddress`）外，还支持以下回调。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClear` | `() => void` | 点击清空按钮清除已选地址时触发。 |

### MapSelect Methods

`ref`（类型 `MapSelectInstance`，即 `HTMLDivElement`）指向地图选择器根 `div` 元素。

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

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-map-locate-me-background-color` | `var(--c-sys-color-surface-default)` | `background` |
| `--c-map-locate-me-bottom` | `var(--c-spacing-10)` | `bottom` |
| `--c-map-locate-me-icon-size` | `18px` | `height`, `width` |
| `--c-map-locate-me-left` | `var(--c-sys-space-5)` | `left` |
| `--c-map-locate-me-shadow-blur` | `var(--c-sys-space-2)` | `box-shadow` |
| `--c-map-locate-me-shadow-color` | `var(--c-gray-10)` | `box-shadow` |
| `--c-map-locate-me-size` | `var(--c-size-6)` | `height`, `width` |
| `--c-map-poi-address-color` | `var(--c-sys-color-content-tertiary)` | `color`, `stroke` |
| `--c-map-poi-address-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-map-poi-background-color` | `var(--c-gray-10)` | `background-color` |
| `--c-map-poi-border-radius` | `var(--c-size-25)` | `border-radius` |
| `--c-map-poi-edit-margin-left` | `var(--c-sys-space-2)` | `margin-inline-start` |
| `--c-map-poi-name-color` | `var(--c-color-white)` | `color` |
| `--c-map-poi-name-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-map-poi-padding-horizontal` | `var(--c-sys-space-8)` | `padding` |
| `--c-map-poi-padding-vertical` | `var(--c-spacing-5)` | `padding` |
| `--c-map-poi-translate-y` | `-7px` | `transform` |
| `--c-map-position-current-right` | `var(--c-size-10)` | `right` |
| `--c-map-position-current-size` | `var(--c-size-6)` | `height`, `width` |
| `--c-map-position-current-top` | `var(--c-size-25)` | `top` |
| `--c-map-position-dot-margin-left` | `calc(-1 * var(--c-sys-space-5))` | `margin-left` |
| `--c-map-position-dot-margin-top` | `calc(-1 * var(--c-size-6))` | `margin-top` |
| `--c-map-position-dot-size` | `var(--c-size-6)` | `height`, `width` |
| `--c-map-search-box-padding-horizontal` | `var(--c-sys-space-5)` | `padding` |
| `--c-map-search-box-padding-vertical` | `7px` | `padding` |
| `--c-map-search-empty-padding` | `var(--c-sys-space-7)` | `padding` |
| `--c-map-search-item-address-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-map-search-item-name-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-map-search-item-padding-horizontal` | `var(--c-sys-space-5)` | `padding` |
| `--c-map-search-item-padding-vertical` | `var(--c-sys-space-4)` | `padding` |
| `--c-map-search-item-background-color-selected` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-map-search-margin` | `var(--c-sys-space-8)` | `margin` |
| `--c-map-search-width` | `230px` | `width` |
| `--c-map-tips-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-map-tips-padding-vertical` | `var(--c-spacing-5)` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-map-locate-me-icon-size: 18px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
