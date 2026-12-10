## 头像 API

从 `@cedar-design/ui-react/avatar` 导入 `Avatar`、`AvatarGroup` 及对应类型，从 `@cedar-design/ui-react/avatar/style` 导入样式。

### Avatar 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `imageUrl` | `string` | - | 主头像图片地址。切换地址后会重新计算图片加载状态。 |
| `alt` | `string` | `""` | 图片替代文本。 |
| `objectFit` | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` | 图片填充方式。 |
| `lazy` | `boolean` | `false` | 是否启用视口外图片的延迟加载。 |
| `loading` | `string` | - | 主图片加载期间展示的占位图片地址；未提供时可回退显示 `children`。 |
| `error` | `string` | - | 主图片加载失败时展示的回退图片地址；也可使用 `errorContent` 提供节点回退。 |
| `shape` | `'circle' \| 'square'` | `'circle'` | 头像形状，在 `AvatarGroup` 内未显式指定时可继承组设置。 |
| `size` | `number \| string` | - | 头像宽高；数字按像素（`px`）处理，字符串按 CSS 长度处理。可从 `AvatarGroup` 继承。 |
| `autoFixFontSize` | `boolean` | `true` | 是否自动缩放过长的文字缩写以适应头像宽度，可从 `AvatarGroup` 继承。 |
| `color` | `string` | - | 头像背景色。 |
| `bordered` | `boolean` | `false` | 是否显示描边。 |
| `borderColor` | `string` | - | 自定义描边颜色。 |
| `hoverable` | `boolean` | `false` | 是否启用悬停放大效果。 |
| `triggerType` | `'button' \| 'overlay'` | `'button'` | 交互入口展示形式（按钮式或遮罩式）。使用装饰图标时可通过 `Enter` 或空格键激活头像；若内嵌了独立交互控件，则由该控件自行处理键盘操作。 |
| `triggerIconStyle` | `CSSProperties` | - | 交互图标容器的自定义样式。 |
| `triggerAriaLabel` | `string` | - | 交互入口的可访问名称。 |

### Avatar 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 未设置 `imageUrl` 时展示文字缩写或自定义图像；设置 `imageUrl` 时也可在加载期间作为占位内容。 |
| `errorContent` | `ReactNode` | 主图片加载失败且未使用 `error` 图片地址时的自定义回退节点。 |
| `triggerIcon` | `ReactNode` | 按钮式或遮罩式交互入口中展示的图标或控件节点。 |

### Avatar 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onLoad` | `() => void` | 主图片加载成功时触发。React 水合前已加载完成的图片也会报告一次成功。 |
| `onError` | `() => void` | 主图片加载失败时触发。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 处理头像及其实际 DOM 子树中的点击事件；通过 Portal 渲染到外部容器的操作可独立处理自身事件。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | 处理头像及其实际 DOM 子树中的键盘按键事件；装饰性交互入口支持 `Enter` 和空格键触发点击。 |

### Avatar 实例引用

`ref`（类型 `AvatarInstance`，即 `HTMLDivElement`）指向头像根 `div` 元素。

### AvatarGroup 属性

可通过 `AvatarGroup` 或 `Avatar.Group` 将多个头像组合展示，并为子头像提供可覆盖的默认外观配置。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `shape` | `'circle' \| 'square'` | `'circle'` | 组内子头像统一继承的默认形状。 |
| `size` | `number \| string` | - | 组内子头像统一继承的宽高尺寸；数字按 `px` 处理，字符串按 CSS 长度处理。 |
| `autoFixFontSize` | `boolean` | `true` | 组内子头像是否默认开启文字自动缩放。 |
| `maxCount` | `number` | `0` | 最多直接显示的头像数量；`0` 表示不限制，超出部分收敛至 `+N` 汇总头像与浮层。 |
| `maxStyle` | `CSSProperties` | - | 溢出数量汇总头像（`+N`）的自定义样式。 |
| `maxPopoverProps` | `Omit<PopoverProps, 'children' \| 'content' \| 'renderReference'>` | - | 溢出头像汇总 `Popover` 弹层的透传属性。 |
| `offset` | `number \| string` | - | 组内相邻头像的重叠偏移量。 |
| `vertical` | `boolean` | `false` | 是否改为纵向堆叠排列。 |
| `zIndexAscend` | `boolean` | `false` | 头像层级（`z-index`）是否按排列顺序递增。 |

### AvatarGroup 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 组内 `Avatar` 子元素列表（支持穿透 `Fragment` 提取子项）。 |

### AvatarGroup 实例引用

`ref`（类型 `AvatarGroupInstance`，即 `HTMLDivElement`）指向头像组根 `div` 元素。
