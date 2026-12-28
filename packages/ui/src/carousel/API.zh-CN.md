## API

从 `@cedar-design/ui-react/carousel` 导入 `Carousel`、`CarouselItem` 及相关类型，从 `@cedar-design/ui-react/carousel/style` 导入样式。

### Carousel Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控当前页码（从 `1` 开始计数）。 | `number` | - |
| `defaultValue` | 非受控初始页码（从 `1` 开始计数）。 | `number` | `1` |
| `loop` | 是否开启首尾循环切换。 | `boolean` | `true` |
| `autoPlay` | 自动播放配置，接受布尔值、毫秒间隔，或 `{ interval?: number; hoverToPause?: boolean }`。当包含 Shadow DOM 宿主在内的外层容器或当前文档隐藏时，自动播放会暂停，恢复可见后重新开始新周期计时。 | `boolean \| number \| CarouselAutoPlayConfig` | `false` |
| `draggable` | 是否支持鼠标拖拽切换。 | `boolean` | `false` |
| `touchable` | 是否支持触摸滑动切换。 | `boolean` | `true` |
| `mousewheel` | 是否支持鼠标滚轮切换。 | `boolean` | `false` |
| `keyboard` | 是否支持键盘方向键切换。 | `boolean` | `false` |
| `orientation` | 轮播排列与滑动轴向。 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `height` | 轮播视口高度。 | `string \| number` | - |
| `slidesPerView` | 每屏同时展示的轮播项数量，也可设为 `'auto'` 按子项自身尺寸排布；布局参数变化时会取消正在进行中的拖动。 | `number \| 'auto'` | `1` |
| `spaceBetween` | 相邻轮播项之间的间距。 | `string \| number` | `0` |
| `centeredSlides` | 是否将当前活动轮播项居中对齐。 | `boolean` | `false` |
| `effect` | 切换过渡效果类型。 | `'slide' \| 'fade' \| 'card'` | `'slide'` |
| `moveSpeed` | 切换动画持续时长（毫秒）。 | `number` | - |
| `transitionTimingFunction` | 切换动画的 CSS 缓动函数。 | `string` | - |
| `showArrow` | 前后切换箭头的显示时机（常显、悬停显示或隐藏）。 | `'always' \| 'hover' \| 'never'` | `'always'` |
| `arrowClass` | 切换箭头附加类名。 | `string` | - |
| `previousButtonAriaLabel` | “上一张”箭头按钮的可访问名称。 | `string` | - |
| `nextButtonAriaLabel` | “下一张”箭头按钮的可访问名称。 | `string` | - |
| `indicator` | 是否显示页码指示器。 | `boolean` | `true` |
| `indicatorType` | 指示器视觉形状。 | `'dot' \| 'line' \| 'slider'` | `'dot'` |
| `indicatorPosition` | 指示器摆放位置。 | `'bottom' \| 'top' \| 'left' \| 'right' \| 'outer'` | `'bottom'` |
| `indicatorClass` | 指示器容器附加类名。 | `string` | - |
| `indicatorColor` | 自定义指示器颜色。 | `string` | - |
| `trigger` | 指示器触发切换的交互方式。 | `'click' \| 'hover'` | `'click'` |
| `aria-label` | 轮播区域根容器的可访问名称。 | `string` | - |

### Carousel Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 使用 `Carousel.Item`（`CarouselItem`）包裹的轮播项节点列表。 |
| `renderPrev` | `(scope: CarouselSlotProps) => ReactNode` | 自定义“上一张”控制控件，`scope` 包含 `next`、`prev`、`to`、`resize`、`slideNumber`、`length` 和 `hovering`。 |
| `renderNext` | `(scope: CarouselSlotProps) => ReactNode` | 自定义“下一张”控制控件，`scope` 参数同 `renderPrev`。 |
| `renderIndicator` | `(scope: CarouselSlotProps) => ReactNode` | 自定义指示器区域，`scope` 参数同 `renderPrev`。 |

### Carousel Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: number) => void` | 页码变化时触发，接收从 `1` 开始的目标页码。 |
| `onChange` | `(slideNumber: number, previousSlideNumber: number, isManual: boolean) => void` | 页码切换时触发，依次接收新页码、切换前页码以及是否由用户手动/主动触发。 |

### Carousel Methods

通过 `ref`（类型 `CarouselInstance`）调用以下导航与布局方法，页码从 `1` 开始。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `next` | `(options?: CarouselToOptions) => void` | 切换到下一页。 |
| `prev` | `(options?: CarouselToOptions) => void` | 切换到上一页。 |
| `to` | `(slideNumber: number, options?: CarouselToOptions) => void` | 跳转到从 `1` 开始计数的目标页码。 |
| `resize` | `() => void` | 容器尺寸外部变更后手动重新测量轮播布局。 |

### CarouselItem Slots

可通过 `Carousel.Item` 或 `CarouselItem` 声明单个轮播项，同时支持原生 `div` 属性。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 单个轮播页内的展示内容。 |

### CarouselItem Methods

`ref`（类型 `CarouselItemInstance`，即 `HTMLDivElement`）指向单个轮播项根 `div` 元素。

## Types

```ts
import {
  Carousel,
  CarouselItem,
  type CarouselArrowType,
  type CarouselAutoPlayConfig,
  type CarouselChangeData,
  type CarouselEffect,
  type CarouselEmits,
  type CarouselExpose,
  type CarouselIndicatorPosition,
  type CarouselIndicatorType,
  type CarouselInstance,
  type CarouselItemInstance,
  type CarouselItemProps,
  type CarouselItemSlots,
  type CarouselOrientation,
  type CarouselProps,
  type CarouselSlotProps,
  type CarouselSlots,
  type CarouselToOptions,
  type CarouselTriggerEvent,
} from '@cedar-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-carousel-arrow-background-color` | `rgb(0 0 0 / 35%)` | `background` |
| `--c-carousel-arrow-background-color-hover` | `rgb(0 0 0 / 55%)` | `background` |
| `--c-carousel-arrow-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-carousel-arrow-disabled-opacity` | `0.4` | `opacity` |
| `--c-carousel-arrow-font-size` | `var(--c-sys-font-size-xl)` | `font-size` |
| `--c-carousel-arrow-margin` | `var(--c-sys-space-4)` | `bottom`, `left`, `right`, `top` |
| `--c-carousel-arrow-size` | `var(--c-sys-control-height-md)` | `height`, `width` |
| `--c-carousel-card-duration` | `var(--c-sys-motion-duration-standard)` | `transition` |
| `--c-carousel-card-opacity` | `0.6` | `opacity` |
| `--c-carousel-card-scale` | `0.85` | `transform` |
| `--c-carousel-fade-duration` | `var(--c-sys-motion-duration-standard)` | `transition` |
| `--c-carousel-color-focus` | `var(--c-sys-color-action-primary)` | 组件样式 |
| `--c-carousel-focus-offset` | `2px` | 组件样式 |
| `--c-carousel-focus-width` | `2px` | 组件样式 |
| `--c-carousel-indicator-color-active` | `var(--c-sys-color-content-on-dark)` | `background` |
| `--c-carousel-indicator-color-default` | `rgb(255 255 255 / 35%)` | `background` |
| `--c-carousel-indicator-dot-size` | `8px` | `height`, `width` |
| `--c-carousel-indicator-gap` | `var(--c-sys-space-3)` | `gap` |
| `--c-carousel-indicator-line-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-carousel-indicator-line-height` | `3px` | `height` |
| `--c-carousel-indicator-line-width` | `20px` | `width` |
| `--c-carousel-indicator-outer-margin-bottom` | `var(--c-sys-space-8)` | `padding-bottom` |
| `--c-carousel-indicator-position` | `var(--c-sys-space-4)` | `bottom`, `left`, `right`, `top` |
| `--c-carousel-navigation-z-index` | `10` | `z-index` |
| `--c-carousel-transition-duration` | `var(--c-sys-motion-duration-standard)` | `transition` |
| `--c-carousel-transition-timing-function` | `ease` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-carousel-arrow-background-color: rgb(0 0 0 / 35%);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
