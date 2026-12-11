## 空状态 API

从 `@cedar-design/ui-react/empty` 导入 `Empty`、`EmptyProps`、`EmptyImageSize` 和 `EmptyInstance`，从 `@cedar-design/ui-react/empty/style` 导入样式。

当 `Empty` 未设置自定义 `image`、`imageUrl`、`description`、`children` 或 `extra` 时，外层 Cedar `ConfigProvider` 可通过 `renderEmpty` 提供统一的空状态节点。

### Empty 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `description` | `string` | - | 空状态文本描述；未传且无 `children` 时使用组件库当前语言包的默认空态文案。 |
| `showDescription` | `boolean` | `true` | 控制描述文字区域是否可见。 |
| `imageUrl` | `string` | - | 自定义空状态图片网址；同时传入 `image` 节点时以 `image` 优先。 |
| `alt` | `string` | `""` | 使用 `imageUrl` 渲染图片时的替代文本。 |
| `imageSize` | `EmptyImageSize`（`ComponentSize \| number \| string`） | `'md'` | 图像区域尺寸，支持 `'xs'`–`'xl'` 预设尺寸、像素数字或 CSS 长度。 |
| `showIcon` | `boolean` | `true` | 控制顶部图标或图像区域是否显示。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义富文本或节点形式的描述内容，优先级高于 `description`。 |
| `image` | `ReactNode` | 自定义图像或 SVG 图标节点，优先级高于 `imageUrl` 与内置默认图标。 |
| `extra` | `ReactNode` | 底部后续操作区（如刷新列表、清除筛选按钮）；隐藏描述或图标时，该操作区仍然保持可用。 |

### 实例引用

`ref`（类型 `EmptyInstance`，即 `HTMLDivElement`）指向空状态根 `div` 元素。
