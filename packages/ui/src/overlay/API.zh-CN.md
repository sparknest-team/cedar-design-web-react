# Overlay API

`Overlay` 渲染遮罩和上方的内容。需要初始焦点、焦点限制或对话框无障碍名称时，可使用 `Dialog` 或由内容负责这些行为。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | `-` | 受控显示状态；配合 `onOpenChange` 管理显示与隐藏。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始显示状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | 挂载容器，可传选择器或元素，默认挂载到所属文档的 `body`。传 `false` 时原地渲染，初始打开的浮层会出现在服务端 HTML 中。 |
| `lockScroll` | `boolean` | `true` | 是否锁定滚动。挂载容器在离场过渡结束前保持滚动锁定，原地渲染时锁定所属文档的 `body`。 |
| `unmountOnClose` | `boolean` | `true` | 关闭后是否卸载内容；设为 `false` 可在关闭后保留内容。 |
| `overlayClosable` | `boolean` | `true` | 点击当前活动遮罩时是否同时请求关闭。 |
| `escToClose` | `boolean` | `true` | 顶层浮层收到尚未处理的 `Escape` 键时是否同时请求关闭。 |
| `zIndex` | `number` | `-` | 覆盖自动计算的堆叠层级。 |
| `dir` | `string` | `-` | 覆盖从上下文继承的阅读方向。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 放置在遮罩上方的内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 请求变更显示状态时调用；请求关闭时收到 `false`。 |
| `onClick` | `(event: MouseEvent) => void` | 指针从当前遮罩按下并在遮罩上点击时触发，接收原生 `MouseEvent`；`overlayClosable` 为 `true` 时同时请求关闭。 |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | 顶层浮层收到尚未处理的 `Escape` 时调用；`escToClose` 为 `true` 时同时请求关闭。 |
| `onOpen` | `() => void` | 入场过渡开始时调用。 |
| `onOpened` | `() => void` | 入场过渡结束时调用。 |
| `onClose` | `() => void` | 离场过渡开始时调用。 |
| `onClosed` | `() => void` | 离场过渡结束时调用。 |

### 实例方法

通过 `ref` 获取 `OverlayInstance` 实例调用以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `isTopLayer` | `(event?: Event) => boolean` | 判断当前浮层是否位于顶层，以及指定事件是否归属当前浮层。 |
