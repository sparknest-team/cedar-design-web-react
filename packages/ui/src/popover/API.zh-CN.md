## 气泡卡片 API

从 `@cedar-design/ui-react/popover` 导入 `Popover`，从 `@cedar-design/ui-react/popover/style` 导入样式。`Popover` 同时支持 `Trigger` 的全部交互、定位及弹层配置项。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | `-` | 受控可见状态，配合 `onOpenChange` 管理显隐。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始可见状态。 |
| `trigger` | `PopoverTrigger \| readonly PopoverTrigger[]` | `'click'` | 触发气泡打开与关闭的交互方式。 |
| `placement` | `PopoverPlacement` | `'bottom'` | 气泡相对于触发元素的弹出方位。 |
| `showArrow` | `boolean` | `true` | 是否显示指向触发元素的箭头。 |
| `popupOffset` | `number` | `10` | 气泡与触发元素之间的像素间距。 |
| `unmountOnClose` | `boolean` | `false` | 关闭后是否卸载弹层内容。默认关闭后仍保留内容挂载，便于保留输入草稿和 React 状态。 |
| `closeOnClickReference` | `boolean` | `true` | 再次点击触发元素时是否关闭已打开的气泡。 |
| `autoFitTransformOrigin` | `boolean` | `true` | 是否根据实际弹出方位自动调整动画变换原点。 |
| `reference` | `HTMLElement \| SVGElement \| string` | `-` | 绑定外部触发元素或选择器。 |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | 弹层挂载容器；可通过修改挂载容器动态迁移已打开的弹层。 |
| `hideEmpty` | `boolean` | `false` | 当 `title` 与 `content` 均为空时是否抑制弹层展示。 |
| `disabled` | `boolean` | `false` | 是否禁用气泡触发交互。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 气泡标题内容；标题存在时自动通过 `aria-labelledby` 为气泡命名。 |
| `content` | `ReactNode` | 气泡主体内容。 |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 默认包裹的触发元素。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 定制触发元素渲染，需将 `scope.bindReference()` 属性展开到实际触发节点上。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 请求变更可见状态时触发。 |
| `onOpen` | `() => void` | 打开过渡开始时触发。 |
| `onOpened` | `() => void` | 打开过渡完成时触发。 |
| `onClose` | `() => void` | 关闭过渡开始时触发。 |
| `onClosed` | `() => void` | 关闭过渡完成时触发。 |
| `onResize` | `() => void` | 弹层或触发元素尺寸变化引起重算时触发。 |
| `onClickOutside` | `(event: Event) => void` | 点击弹层与触发元素外部时触发。 |

### 实例方法

通过 `ref` 获取 `PopoverInstance` 实例调用以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 命令式打开气泡卡片。 |
| `close` | `() => void` | 命令式关闭气泡卡片。 |
| `resize` | `() => void` | 重新测量并定位已打开的弹层。 |
| `focusReference` | `() => void` | 将焦点聚焦到当前触发锚点元素；在 `setReference()` 后可在同一事件处理函数内直接聚焦新锚点。 |
| `setReference` | `(target?: HTMLElement \| SVGElement \| string) => void` | 动态切换外部触发锚点元素；调用后可在同一事件处理函数内通过 `getReference()` 或 `focusReference()` 读取并聚焦新锚点。 |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | 获取当前解析后的触发锚点元素。 |
| `isTopLayer` | `(event?: Event) => boolean` | 判断当前气泡是否位于最顶层及指定事件是否归属该层。 |
