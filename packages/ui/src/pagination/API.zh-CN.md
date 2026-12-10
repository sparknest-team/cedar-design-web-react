## 分页 API

从 `@cedar-design/ui-react/pagination` 导入 `Pagination`，从 `@cedar-design/ui-react/pagination/style` 导入样式。

### 页码与每页条数

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `total` | `number` | `-` | 记录总数（必填，非负安全整数）。 |
| `modelValue` | `number` | `-` | 受控当前页码，页码从 `1` 开始；配合 `onModelValueChange` 或 `onChange` 管理翻页。 |
| `defaultValue` | `number` | `1` | 非受控初始页码，从 `1` 开始。 |
| `pageSize` | `number` | `-` | 受控每页记录数（正安全整数）。 |
| `defaultPageSize` | `number` | `10` | 非受控初始每页记录数。 |
| `autoAdjust` | `boolean` | `true` | 切换每页条数后尽量保留原首条记录，并在数据缩减时将页码限制在有效范围。同批调整每页条数并指定页码时，使用指定页码当时生效的每页条数。 |
| `disabled` | `boolean` | `false` | 禁用全部分页交互控件。 |
| `hideOnSinglePage` | `boolean` | `false` | 最多只有一页时隐藏分页组件。 |

### 布局与控件

按 `Enter` 或离开跳页输入框可提交页码修改；布局暂时移除跳页输入框时会保留未提交内容，当前页变化后清除旧输入。已聚焦的省略号按钮在跳页后消失时，焦点会移到实际选中的页码。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `simple` | `boolean` | `false` | 直接启用简洁分页布局。 |
| `responsive` | `boolean` | `true` | 是否按容器宽度自动切换为紧凑简洁布局。 |
| `compactBreakpoint` | `number` | `480` | `responsive` 开启时触发简洁布局的容器宽度断点（像素）。 |
| `showTotal` | `boolean` | `false` | 是否显示总记录数。 |
| `showJumper` | `boolean` | `false` | 是否显示快速跳页输入框。 |
| `showPageSize` | `boolean` | `false` | 是否显示每页条数选择器。 |
| `pageSizeOptions` | `readonly number[]` | `[10, 20, 30, 40, 50]` | 每页条数选择器的候选数值列表（非空正安全整数数组）。 |
| `pageSizeProps` | `PaginationPageSizeProps` | `-` | 透传给每页条数选择器的配置项。 |
| `showMore` | `boolean` | `false` | 是否展示更多页提示省略状态。 |
| `baseSize` | `number` | `6` | 触发省略折叠前的基准页码窗口大小（`1`–`201`）。 |
| `bufferSize` | `number` | `2` | 当前页两侧显示的相邻缓冲页码数（`0`–`100`）。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 分页控件尺寸。 |
| `elevation` | `boolean \| number` | `false` | 分页按钮投影等级；`true` 对应第 2 级。 |
| `pageItemStyle` | `CSSProperties` | `-` | 普通页码项的自定义行内样式。 |
| `activePageItemStyle` | `CSSProperties` | `-` | 当前激活页码项的自定义行内样式。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderTotal` | `(scope: { total: number }) => ReactNode` | 自定义总记录数展示内容。 |
| `renderPageItem` | `(scope: { page: number }) => ReactNode` | 自定义数字页码项内容。 |
| `renderPageItemStep` | `(scope: { type: 'previous' \| 'next' }) => ReactNode` | 自定义上一页与下一页翻页控件内容，回调接收 `previous` 或 `next` 类型。 |
| `renderPageItemEllipsis` | `() => ReactNode` | 自定义省略项内容。 |
| `jumperPrepend` | `ReactNode` | 在完整布局的跳页输入框前加入自定义内容。 |
| `jumperAppend` | `ReactNode` | 在完整布局的跳页输入框后加入自定义内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onModelValueChange` | `(page: number) => void` | 页码更新时触发；翻页或自动校正时先调用 `onModelValueChange`，再调用 `onChange`。 |
| `onChange` | `(page: number) => void` | 页码变化或自动校正完成时触发，在 `onModelValueChange` 之后调用。 |
| `onPageSizeUpdate` | `(size: number) => void` | 切换每页条数时触发；先调用 `onPageSizeUpdate`，再调用 `onPageSizeChange`。 |
| `onPageSizeChange` | `(size: number) => void` | 每页条数变更时触发，在 `onPageSizeUpdate` 之后调用。 |

### 实例引用

`ref`（`PaginationInstance`）指向分页根 `HTMLElement` 元素。
