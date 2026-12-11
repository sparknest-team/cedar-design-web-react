## Icon API

从 `@cedar-design/ui-react/icon` 导入 `Icon`、`IconProvider`、`IconProps` 和 `IconInstance`，并同时导入 `@cedar-design/ui-react/icon/style` 样式入口。`Icon` 渲染原生 `span` 并透传标准 HTML 属性。

### Icon 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `string` | - | 短横线命名（kebab-case）的图标名，从最近的 `IconProvider` 注册表中查找对应图形组件；若同时传入 `children` 则优先渲染 `children`，名称未注册时渲染空 `span`。 |
| `size` | `number \| string` | - | 图标字号尺寸；数字和数值字符串按像素（`px`）处理，也可传入其他 CSS 长度值。 |
| `color` | `string` | - | 图标颜色；使用 `currentColor` 的 SVG 会自动继承该颜色。 |
| `rotate` | `number` | - | 静态旋转角度（单位为度 `deg`）。 |
| `spin` | `boolean` | `false` | 是否开启持续旋转动画；内置旋转动画遵循系统的减少动态效果（`prefers-reduced-motion: reduce`）设置。 |
| `transition` | `number \| string` | `0` | 切换不同 `name` 图标时的过渡动画时长（毫秒，支持数字或数值字符串）；减少动态效果开启或存在显式 `children` 时直接切换。 |
| `animationClass` | `string` | - | 替换 `name` 切换过渡期间默认应用的动画类名（默认 `'c-icon--shrinking'`）。 |
| `role` | `AriaRole` | - | 原生 ARIA 角色；独立传达信息的图形请设为 `role="img"` 并搭配可访问名称。 |
| `aria-label` | `string` | - | 独立信息性图标的可访问名称。 |
| `aria-labelledby` | `string` | - | 关联外部文本元素 ID 为独立图标命名。 |
| `aria-hidden` | `Booleanish` | - | 按钮等交互控件内的纯装饰图标请设为 `aria-hidden="true"`，并由外层按钮本身提供操作名称。 |

### Icon 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 直接传入已导入的 SVG 组件等自定义图形节点，优先级高于 `name`。 |

### Icon 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLSpanElement>) => void` | 接收实际 `span` 或其 DOM 后代内的点击事件；通过 Portal 渲染到其他容器的控件仍独立处理自己的点击。 |

### Icon 实例引用

`ref`（类型 `IconInstance`，即 `HTMLSpanElement`）指向图标根 `span` 元素。

### IconProvider 属性

`IconProvider` 将图标组件映射表作用于其 React 后代子树。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `icons` | `Readonly<Record<string, ComponentType>>`（必填） | - | 图标注册映射表；例如键名 `IconCheckCircle`（或库别名 `CIconCheckCircle`）可匹配 `<Icon name="check-circle" />`。 |

### IconProvider 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 消费该图标注册表的 React 子树节点。 |
