## Card API

从 `@cedar-design/ui-react/card` 导入 `Card`、`CardProps` 和 `CardInstance`，从 `@cedar-design/ui-react/card/style` 导入样式。`Card` 渲染为原生 `div`，以下属性可与原生根节点属性配合使用。

### Card 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `'outline' \| 'tonal' \| 'default'` | `'outline'` | 卡片视觉外观变体。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | 卡片内容密度尺寸；未显式传入时，Cedar 在全局配置尺寸为 `'xs'` 或 `'sm'` 时使用 `'sm'`，其余情况使用 `'md'`。 |
| `direction` | `'column' \| 'row' \| 'row-reverse'` | `'column'` | 封面与正文的排列方向。 |
| `footerAlign` | `'start' \| 'center' \| 'end'` | `'end'` | 页脚内容的水平对齐方式，起止位置随阅读方向变化。 |
| `hoverable` | `boolean` | `false` | 是否开启悬停交互反馈。 |
| `ripple` | `boolean` | `false` | 是否开启点击水波纹反馈。 |
| `elevation` | `boolean \| number` | `false` | 在 `'default'` 外观下支持 `0–24` 级阴影，`true` 对应第 `1` 级。 |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - | 标题语义级别；传入 `1` 至 `6` 时将 `title` 渲染为对应的原生 `h1`–`h6` 元素，省略时使用 `span`。 |
| `titleStyle` | `CSSProperties` | - | 标题区域自定义行内样式。 |
| `topDivider` | `boolean` | `false` | 是否在头部下方显示顶部分隔线。 |
| `bottomDivider` | `boolean` | `false` | 是否在页脚上方显示底部分隔线。 |
| `imageSrc` | `string` | - | 封面图片地址；传入自定义 `cover` 时以 `cover` 优先。 |
| `imageAlt` | `string` | - | 封面图片替代文字；信息性图片请提供描述文本，装饰性图片传空字符串 `""`。 |
| `imageFit` | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` | 封面图片的填充裁剪方式。 |
| `imageWidth` | `string \| number` | - | 封面图片宽度。 |
| `imageHeight` | `string \| number` | - | 封面图片高度。 |
| `floating` | `boolean` | `false` | 受控设置纵向（`direction="column"`）卡片的浮层展开状态；关闭时通过 `onFloatingChange` 传入 `false`，调用方需同步状态。已挂载的 `Card` 移入同源 `iframe` 后，面板内的 `Escape` 可立即关闭。 |
| `floatingDuration` | `number` | `250` | 浮层展开与收起的过渡动画时长（毫秒）。 |
| `aria-label` | `string` | - | 浮层展开面板的可访问名称（无自定义 `header` 时也可由纯文本 `title` 自动命名）。 |
| `aria-labelledby` | `string` | - | 关联自定义可见标题元素 ID 以为展开面板命名。 |
| `ariaLabel` | `string` | - | 兼容展开面板 `aria-label` 的驼峰属性别名。 |
| `ariaLabelledby` | `string` | - | 兼容展开面板 `aria-labelledby` 的驼峰属性别名。 |
| `closeButtonAriaLabel` | `string` | - | 展开面板默认关闭按钮的可访问名称。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 标题内容；未设置自定义 `header` 且为纯文本时可用于为展开面板提供默认可访问名称。 |
| `subtitle` | `ReactNode` | 副标题内容。 |
| `description` | `ReactNode` | 标题区辅助描述内容。 |
| `titleAction` | `ReactNode` | 标题区右侧附加操作节点。 |
| `header` | `ReactNode` | 自定义整个卡片头部区域，替换默认的 `title` / `subtitle` / `description` 结构。 |
| `children` | `ReactNode` | 卡片主体正文内容。 |
| `footer` | `ReactNode` | 卡片底部页脚内容。 |
| `cover` | `ReactNode` | 自定义封面节点，优先级高于 `imageSrc`。 |
| `floatingContent` | `ReactNode` | 卡片处于 `floating` 展开态时额外展示的展开区内容。 |
| `closeButton` | `ReactNode \| ((close: () => void) => ReactNode)` | 自定义浮层关闭控件；传入渲染函数时接收 `close` 关闭触发函数。保留的 `close` 函数会调用最新回调，并在组件被 `Activity` 隐藏或卸载期间暂停响应。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onFloatingChange` | `(value: boolean) => void` | 浮层卡片请求更新展开状态（如点击关闭控件或按下 `Escape` 请求 `false`）时触发。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 卡片自身 DOM 内发生点击时接收 React 鼠标事件；通过 Portal 渲染到外部容器的按钮仍独立处理自身点击。 |

### 实例引用

`ref`（类型 `CardInstance`，即 `HTMLDivElement`）指向卡片根 `div` 元素。
