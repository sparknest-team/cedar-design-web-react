## 骨架屏 API

从 `@cedar-design/ui-react/skeleton` 导入 `Skeleton`、`SkeletonLine`（亦可通过 `Skeleton.Line` 访问）和 `SkeletonShape`（亦可通过 `Skeleton.Shape` 访问），从 `@cedar-design/ui-react/skeleton/style` 导入样式。

### Skeleton 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `loading` | `boolean` | `true` | 是否处于加载态。为 `true` 时展示占位并设置 `aria-busy="true"`，为 `false` 时展示 `children`。 |
| `animation` | `boolean` | `true` | 是否启用闪动过渡动画效果。 |
| `avatar` | `boolean` | `false` | 是否显示头像占位。 |
| `avatarSize` | `number \| string` | - | 头像占位宽高，接受像素数字、纯数字字符串或 CSS 长度。 |
| `card` | `boolean` | `false` | 是否显示顶部卡片区占位。 |
| `cardHeight` | `number \| string` | - | 卡片区占位高度，接受像素数字、纯数字字符串或 CSS 长度。 |
| `title` | `boolean` | `false` | 是否显示标题占位行。 |
| `titleWidth` | `number \| string` | - | 标题占位宽度，接受像素数字、纯数字字符串或 CSS 长度。 |
| `rows` | `number \| string` | `3` | 内容占位行数。 |
| `rowsWidth` | `(number \| string)[]` | `[]` | 各内容占位行的宽度数组，每项接受像素数字、纯数字字符串或 CSS 长度。 |
| `fullscreen` | `boolean` | `false` | 加载时是否使用全屏视口占位。 |
| `fullscreenZIndex` | `number \| string` | `100` | 全屏视口占位的 `z-index` 层级。 |

### Skeleton 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `template` | `ReactNode` | 自定义加载态占位模板，非全屏模式下替换默认的卡片、头像、标题及文本行占位结构。 |
| `children` | `ReactNode` | 加载完成（`loading={false}`）时渲染的实际内容。 |

### Skeleton 实例引用

`ref`（类型为 `SkeletonInstance`）指向原生的根容器 `HTMLDivElement` 元素。

### SkeletonLine 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `rows` | `number` | `1` | 文本占位行数。 |
| `widths` | `(number \| string)[]` | `[]` | 各行文本占位的宽度数组，每项接受像素数字、纯数字字符串或 CSS 长度。 |
| `lineHeight` | `number` | `20` | 单行占位高度（单位 px）。 |
| `lineSpacing` | `number` | `15` | 相邻占位行之间的上边距间距（单位 px）。 |

### SkeletonLine 实例引用

`ref`（类型为 `SkeletonLineInstance`）指向原生的 `HTMLUListElement`（`<ul>`）元素。

### SkeletonShape 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `shape` | `'square' \| 'circle'` | `'square'` | 图形占位形状，可选方形或圆形。 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 图形占位尺寸。 |

### SkeletonShape 实例引用

`ref`（类型为 `SkeletonShapeInstance`）指向原生的 `HTMLDivElement` 元素。
