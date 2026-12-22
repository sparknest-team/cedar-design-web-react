## API

# Watermark API

从 `@cedar-design/ui-react/watermark` 导入 `Watermark` 及相关类型（`WatermarkProps`、`WatermarkInstance`、`WatermarkExpose`、`WatermarkFont`、`WatermarkError`），从 `@cedar-design/ui-react/watermark/style` 导入样式。

`Watermark` 在子内容上方叠加装饰水印层，指针事件可穿透。根 `div` 接收原生 `HTMLAttributes<HTMLDivElement>` 属性（不含原生 `content` 与 `onError`）。

### Watermark Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `content` | 单行水印字符串或多行字符串数组；同时传入 `image` 时优先绘制图片，图片加载失败时用已提供的 `content` 文字回退。 | `string \| string[]` | `-` |
| `image` | 水印图片 URL，优先于 `content` 绘制；图片加载失败且已提供 `content` 时自动回退为文字水印。 | `string` | `-` |
| `width` | 水印图案的像素宽度；省略时按图片自然宽度或测量文本宽度自动计算。 | `number` | `-` |
| `height` | 水印图案的像素高度；省略时按图片高度（仅指定 `width` 时按图片宽高比缩放）或文本总行高自动计算。 | `number` | `-` |
| `gap` | 水平方向与垂直方向的水印像素间距 `[gapX, gapY]`。 | `[number, number]` | `[90, 90]` |
| `offset` | 水平方向与垂直方向的水印像素偏移，默认为对应 `gap` 的一半。 | `[number, number]` | `[gap[0] / 2, gap[1] / 2]` |
| `rotate` | 水印旋转角度（度）。 | `number` | `-22` |
| `alpha` | 水印不透明度，取值范围为 `0` 至 `1`。 | `number` | `1` |
| `grayscale` | 是否将水印图案转换为灰度绘制。 | `boolean` | `false` |
| `zIndex` | 水印层的 `z-index` 层级。 | `number` | `6` |
| `repeat` | 是否平铺重复水印图案。 | `boolean` | `true` |
| `staggered` | 平铺时是否采用隔行交错排列（仅在 `repeat` 为 `true` 时生效）。 | `boolean` | `true` |
| `fullscreen` | 全屏模式；开启后将水印层挂载到所属文档的 `body` 并覆盖整个视口。 | `boolean` | `false` |
| `font` | 文字水印字体样式配置，详见下方 `WatermarkFont 属性`。 | `WatermarkFont` | `-` |
| `antiTamper` | 防篡改保护；默认开启，水印层被移除或受监听属性（`class`、`style`、`aria-hidden`）被修改时会自动恢复。 | `boolean` | `true` |

### Watermark Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 被水印层覆盖的子节点内容。 |

### Watermark Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onError` | `(payload: WatermarkError) => void` | 图片加载或 Canvas 绘制报错时触发；`payload` 包含错误来源 `source`（`'image' \| 'canvas'`）和原始错误对象 `error`。 |

### Watermark Methods

通过 `ref` 获取 `WatermarkInstance`（别名 `WatermarkExpose`）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `redraw` | `() => Promise<void>` | 按当前属性及计算主题色重新生成并绘制水印层，返回 `Promise<void>`。 |

### WatermarkFont Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `color` | 文本颜色；省略时读取根元素的 `--c-watermark-content-color` 计算值（未设置时回退为 `'rgba(0, 0, 0, 0.15)'`）。 | `string` | `'--c-watermark-content-color'` |
| `fontSize` | 字号（像素）。 | `number` | `16` |
| `fontFamily` | 字体族名称。 | `string` | `'sans-serif'` |
| `fontStyle` | 字体样式。 | `'normal' \| 'italic' \| 'oblique'` | `'normal'` |
| `fontWeight` | 字重。 | `string \| number` | `'normal'` |
| `textAlign` | 文本对齐方式（如 `'center'`、`'left'`、`'right'`、`'start'`、`'end'`）。 | `CanvasTextAlign` | `'center'` |
| `lineHeight` | 行高（像素），默认为 `fontSize` 乘 `1.4` 后四舍五入取整。 | `number` | `Math.round(fontSize * 1.4)` |

## Types

```ts
import {
  Watermark,
  type WatermarkError,
  type WatermarkExpose,
  type WatermarkFont,
  type WatermarkInstance,
  type WatermarkProps,
} from '@cedar-design/ui-react'
```

```ts
export type WatermarkInstance = WatermarkExpose
```

## CSS Variables

水印颜色取自组件计算后的 CSS 变量；组件及其当前祖先的 `class` 或 `style` 改变导致颜色变化时会自动重绘。通过 CSSOM、媒体查询等无法观察到的变化，以及移动到新祖先后，可调用 `redraw()` 更新。`anti-tamper` 仅恢复受管水印层的移除及 class/style 修改，不能作为安全防护。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-watermark-content-color` | `rgba(0, 0, 0, 0.15)` | 组件样式 |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-watermark-content-color: rgba(0, 0, 0, 0.15);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
