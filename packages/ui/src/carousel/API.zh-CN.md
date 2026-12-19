## 轮播 API

从 `@cedar-design/ui-react/carousel` 导入 `Carousel`、`CarouselItem` 及相关类型，从 `@cedar-design/ui-react/carousel/style` 导入样式。

### Carousel 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `number` | - | 受控当前页码（从 `1` 开始计数）。 |
| `defaultValue` | `number` | `1` | 非受控初始页码（从 `1` 开始计数）。 |
| `loop` | `boolean` | `true` | 是否开启首尾循环切换。 |
| `autoPlay` | `boolean \| number \| CarouselAutoPlayConfig` | `false` | 自动播放配置，接受布尔值、毫秒间隔，或 `{ interval?: number; hoverToPause?: boolean }`。当包含 Shadow DOM 宿主在内的外层容器或当前文档隐藏时，自动播放会暂停，恢复可见后重新开始新周期计时。 |
| `draggable` | `boolean` | `false` | 是否支持鼠标拖拽切换。 |
| `touchable` | `boolean` | `true` | 是否支持触摸滑动切换。 |
| `mousewheel` | `boolean` | `false` | 是否支持鼠标滚轮切换。 |
| `keyboard` | `boolean` | `false` | 是否支持键盘方向键切换。 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 轮播排列与滑动轴向。 |
| `height` | `string \| number` | - | 轮播视口高度。 |
| `slidesPerView` | `number \| 'auto'` | `1` | 每屏同时展示的轮播项数量，也可设为 `'auto'` 按子项自身尺寸排布；布局参数变化时会取消正在进行中的拖动。 |
| `spaceBetween` | `string \| number` | `0` | 相邻轮播项之间的间距。 |
| `centeredSlides` | `boolean` | `false` | 是否将当前活动轮播项居中对齐。 |
| `effect` | `'slide' \| 'fade' \| 'card'` | `'slide'` | 切换过渡效果类型。 |
| `moveSpeed` | `number` | - | 切换动画持续时长（毫秒）。 |
| `transitionTimingFunction` | `string` | - | 切换动画的 CSS 缓动函数。 |
| `showArrow` | `'always' \| 'hover' \| 'never'` | `'always'` | 前后切换箭头的显示时机（常显、悬停显示或隐藏）。 |
| `arrowClass` | `string` | - | 切换箭头附加类名。 |
| `previousButtonAriaLabel` | `string` | - | “上一张”箭头按钮的可访问名称。 |
| `nextButtonAriaLabel` | `string` | - | “下一张”箭头按钮的可访问名称。 |
| `indicator` | `boolean` | `true` | 是否显示页码指示器。 |
| `indicatorType` | `'dot' \| 'line' \| 'slider'` | `'dot'` | 指示器视觉形状。 |
| `indicatorPosition` | `'bottom' \| 'top' \| 'left' \| 'right' \| 'outer'` | `'bottom'` | 指示器摆放位置。 |
| `indicatorClass` | `string` | - | 指示器容器附加类名。 |
| `indicatorColor` | `string` | - | 自定义指示器颜色。 |
| `trigger` | `'click' \| 'hover'` | `'click'` | 指示器触发切换的交互方式。 |
| `aria-label` | `string` | - | 轮播区域根容器的可访问名称。 |

### Carousel 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 使用 `Carousel.Item`（`CarouselItem`）包裹的轮播项节点列表。 |
| `renderPrev` | `(scope: CarouselSlotProps) => ReactNode` | 自定义“上一张”控制控件，`scope` 包含 `next`、`prev`、`to`、`resize`、`slideNumber`、`length` 和 `hovering`。 |
| `renderNext` | `(scope: CarouselSlotProps) => ReactNode` | 自定义“下一张”控制控件，`scope` 参数同 `renderPrev`。 |
| `renderIndicator` | `(scope: CarouselSlotProps) => ReactNode` | 自定义指示器区域，`scope` 参数同 `renderPrev`。 |

### Carousel 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: number) => void` | 页码变化时触发，接收从 `1` 开始的目标页码。 |
| `onChange` | `(slideNumber: number, previousSlideNumber: number, isManual: boolean) => void` | 页码切换时触发，依次接收新页码、切换前页码以及是否由用户手动/主动触发。 |

### Carousel 实例方法

通过 `ref`（类型 `CarouselInstance`）调用以下导航与布局方法，页码从 `1` 开始。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `next` | `(options?: CarouselToOptions) => void` | 切换到下一页。 |
| `prev` | `(options?: CarouselToOptions) => void` | 切换到上一页。 |
| `to` | `(slideNumber: number, options?: CarouselToOptions) => void` | 跳转到从 `1` 开始计数的目标页码。 |
| `resize` | `() => void` | 容器尺寸外部变更后手动重新测量轮播布局。 |

### CarouselItem 渲染属性

可通过 `Carousel.Item` 或 `CarouselItem` 声明单个轮播项，同时支持原生 `div` 属性。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 单个轮播页内的展示内容。 |

### CarouselItem 实例引用

`ref`（类型 `CarouselItemInstance`，即 `HTMLDivElement`）指向单个轮播项根 `div` 元素。
