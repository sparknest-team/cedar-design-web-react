## Map API

通过 `@cedar-design/ui-react/map` 导入 `Map`、`MapSelect` 及相关类型，并加载 `@cedar-design/ui-react/map/style` 使用组件样式。

设备定位取得坐标后会解析地址并提议更新模型，即使底层地图 SDK 在设置中心点时没有同步发出移动事件也能完成；受控值由应用父级决定是否采纳。

动态切换 `enableGisSearch` 会清除当前候选列表，同时保留已输入的搜索文字和当前地图实例；上一配置仍在等待中的 GIS 推荐、显式 SDK 搜索结果和未完成的地点选择都会失效，下一次输入将使用新的搜索服务。

### Map 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `MapValue`（`Record<string, unknown>`，必填） | - | 受控地址与经纬度模型对象。 |
| `defaultValue` | `MapValue` | - | 初始化缺省经纬度等字段时使用的回退默认值对象。 |
| `valueKeyScope` | `MapPoiKeys[]` | - | 限定需要读取和回写更新的 POI 字段范围（默认包含 `longitude`、`latitude`、`address`、`name`、`adcode`、`countryCode`、`city`、`country`）。 |
| `valueKeyAlias` | `Partial<Record<MapPoiKeys, string>>` | - | 将标准 POI 字段名映射为业务模型中的自定义键名。 |
| `mapType` | `'amaps' \| 'google' \| 'qqmaps'` | `'qqmaps'` | 选择地图服务类型（开启 `isInternational` 时自动使用 `'google'`）。 |
| `sdk` | `MapSdk` | - | 显式注入实现地图运行时契约的地图 SDK 适配器对象。 |
| `basePath` | `string` | `'/pe/powerpro'` | 默认逆地理编码与 SDK 服务基础路径前缀。 |
| `isInternational` | `boolean` | `false` | 是否启用国际版地图与海外默认中心坐标。 |
| `geocoderUrl` | `string` | - | 自定义逆地理编码接口请求地址。 |
| `geocoderHandler` | `MapGeocoderHandler` | - | 自定义逆地理编码解析函数 `(longitude, latitude) => MapGeocoderResult \| Promise<MapGeocoderResult>`。 |
| `enableGisSearch` | `boolean` | `false` | 是否启用 GIS 搜索推荐服务。 |
| `driver` | `unknown` | - | 透传给地图 `SearchService` 的底层驱动对象。 |
| `fetch` | `MapFetch` | - | 为地址查询和逆地理编码提供 `{ get, post }` 请求适配器。 |
| `showMapTips` | `boolean` | `true` | 是否显示地图顶部提示信息。 |
| `showName` | `boolean` | `false` | 是否展示地点 POI 名称。 |
| `showLocateMeButton` | `boolean` | `false` | 是否显示“定位到当前位置”按钮。 |
| `showEditAddressButton` | `boolean` | `false` | 是否显示手动编辑地址入口。 |
| `popupContainer` | `PopupContainer` | - | 编辑地址确认浮层的挂载容器。 |

### Map 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: MapValue) => void` | 地图选点、搜索或定位产生新的完整建议模型时触发。 |
| `onChange` | `(changes: MapValue, full: MapValue) => void` | 地址或坐标变化时触发，分别提供 `valueKeyScope` 范围内的变更字段对象与完整解析结果。 |
| `onInit` | `(initial: MapValue, completed: MapValue) => void` | 地图会话初始化完成时触发。 |
| `onError` | `(error: unknown) => void` | SDK 初始化、搜索、定位或逆地理编码失败时触发。 |
| `onLoadingAddress` | `() => void` | 开始解析加载地址信息时触发。 |
| `onLoadedAddress` | `() => void` | 地址信息解析完成时触发。 |

### Map 实例引用

`ref`（类型 `MapInstance`，即 `HTMLDivElement`）指向地图组件根 `div` 元素。

### MapSelect 属性

可通过 `Map.Select` 或 `MapSelect` 使用弹层式地图地址选择器。除继承 `Map` 的全部属性外，还支持以下属性。`MapSelect` 会将 `valueKeyScope` 和 `valueKeyAlias` 传入内部地图编辑器，初始化遵循该字段范围，确认编辑后完整保留范围之外的业务模型字段。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | 是否禁用地址选择器触发与编辑。 |
| `clearable` | `boolean` | `false` | 是否允许一键清空已选地址信息。 |
| `mapStyle` | `CSSProperties` | `{ height: '300px' }` | 弹层内地图视图区域的样式。 |
| `popupContainer` | `DialogProps['popupContainer']` | - | 选址弹窗对话框的挂载容器。 |

### MapSelect 事件回调

除继承 `Map` 的全部事件回调（`onValueChange`、`onChange`、`onInit`、`onError`、`onLoadingAddress`、`onLoadedAddress`）外，还支持以下回调。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClear` | `() => void` | 点击清空按钮清除已选地址时触发。 |

### MapSelect 实例引用

`ref`（类型 `MapSelectInstance`，即 `HTMLDivElement`）指向地图选择器根 `div` 元素。
