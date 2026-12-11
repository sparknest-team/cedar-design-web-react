# Watermark API

从 `@cedar-design/ui-react/watermark` 导入 `Watermark` 及相关类型（`WatermarkProps`、`WatermarkInstance`、`WatermarkExposed`、`WatermarkFont`、`WatermarkError`），从 `@cedar-design/ui-react/watermark/style` 导入样式。

`Watermark` 在子内容上方叠加装饰水印层，指针事件可穿透。根 `div` 接收原生 `HTMLAttributes<HTMLDivElement>` 属性（不含原生 `content` 与 `onError`）。

### Watermark 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `content` | `string \| string[]` | `-` | 单行水印字符串或多行字符串数组；同时传入 `image` 时优先绘制图片，图片加载失败时用已提供的 `content` 文字回退。 |
| `image` | `string` | `-` | 水印图片 URL，优先于 `content` 绘制；图片加载失败且已提供 `content` 时自动回退为文字水印。 |
| `width` | `number` | `-` | 水印图案的像素宽度；省略时按图片自然宽度或测量文本宽度自动计算。 |
| `height` | `number` | `-` | 水印图案的像素高度；省略时按图片高度（仅指定 `width` 时按图片宽高比缩放）或文本总行高自动计算。 |
| `gap` | `[number, number]` | `[90, 90]` | 水平方向与垂直方向的水印像素间距 `[gapX, gapY]`。 |
| `offset` | `[number, number]` | `[gap[0] / 2, gap[1] / 2]` | 水平方向与垂直方向的水印像素偏移，默认为对应 `gap` 的一半。 |
| `rotate` | `number` | `-22` | 水印旋转角度（度）。 |
| `alpha` | `number` | `1` | 水印不透明度，取值范围为 `0` 至 `1`。 |
| `grayscale` | `boolean` | `false` | 是否将水印图案转换为灰度绘制。 |
| `zIndex` | `number` | `6` | 水印层的 `z-index` 层级。 |
| `repeat` | `boolean` | `true` | 是否平铺重复水印图案。 |
| `staggered` | `boolean` | `true` | 平铺时是否采用隔行交错排列（仅在 `repeat` 为 `true` 时生效）。 |
| `fullscreen` | `boolean` | `false` | 全屏模式；开启后将水印层挂载到所属文档的 `body` 并覆盖整个视口。 |
| `font` | `WatermarkFont` | `-` | 文字水印字体样式配置，详见下方 `WatermarkFont 属性`。 |
| `antiTamper` | `boolean` | `true` | 防篡改保护；默认开启，水印层被移除或受监听属性（`class`、`style`、`aria-hidden`）被修改时会自动恢复。 |

### Watermark 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 被水印层覆盖的子节点内容。 |

### Watermark 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onError` | `(payload: WatermarkError) => void` | 图片加载或 Canvas 绘制报错时触发；`payload` 包含错误来源 `source`（`'image' \| 'canvas'`）和原始错误对象 `error`。 |

### Watermark 实例方法

通过 `ref` 获取 `WatermarkInstance`（别名 `WatermarkExposed`）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `redraw` | `() => Promise<void>` | 按当前属性及计算主题色重新生成并绘制水印层，返回 `Promise<void>`。 |

### WatermarkFont 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `color` | `string` | `'--c-watermark-content-color'` | 文本颜色；省略时读取根元素的 `--c-watermark-content-color` 计算值（未设置时回退为 `'rgba(0, 0, 0, 0.15)'`）。 |
| `fontSize` | `number` | `16` | 字号（像素）。 |
| `fontFamily` | `string` | `'sans-serif'` | 字体族名称。 |
| `fontStyle` | `'normal' \| 'italic' \| 'oblique'` | `'normal'` | 字体样式。 |
| `fontWeight` | `string \| number` | `'normal'` | 字重。 |
| `textAlign` | `CanvasTextAlign` | `'center'` | 文本对齐方式（如 `'center'`、`'left'`、`'right'`、`'start'`、`'end'`）。 |
| `lineHeight` | `number` | `Math.round(fontSize * 1.4)` | 行高（像素），默认为 `fontSize` 乘 `1.4` 后四舍五入取整。 |
