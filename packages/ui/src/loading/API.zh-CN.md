## 加载中 API

从 `@cedar-design/ui-react/loading` 导入 `Loading`、`LoadingOverlay` 及相关类型，从 `@cedar-design/ui-react/loading/style` 导入样式。

### Loading 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `type` | `'circle' \| 'wave' \| 'cube' \| 'rect' \| 'disappear'` | `'circle'` | 内置加载动画图形类型。 |
| `size` | `ComponentSize \| number` | `'md'` | 指示器尺寸，接受 `'xs'`–`'xl'` 预设或像素数字。 |
| `radius` | `string \| number` | - | 圆形指示器（`type="circle"`）的自定义半径。 |
| `color` | `string` | - | 自定义指示器与提示文案颜色。 |
| `hideIcon` | `boolean` | `false` | 启用后隐藏旋转图形，可仅展示 `tip` 加载文案。 |
| `loading` | `boolean` | `false` | 包裹 `children` 时用于控制加载遮罩与 `aria-busy` 忙碌状态的开关（原内容保持挂载）；未传 `children` 单独使用时始终直接展示加载指示器。 |

### Loading 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 被加载层包裹的内容区域；省略时作为独立加载指示器渲染（默认 `role="status"`）。 |
| `tip` | `ReactNode` | 指示器下方或旁边展示的加载提示文本或节点。 |
| `icon` | `ReactNode` | 替换内置动画图形的自定义加载指示器节点（未传时可继承 `ConfigProvider` 的 `loading`）。 |

### Loading 实例引用

`ref`（类型 `LoadingInstance`，即 `HTMLDivElement`）指向加载组件根 `div` 元素。

### LoadingOverlay 属性

`LoadingOverlay` 通过 Portal 将加载遮罩挂载到已有 DOM 元素或全屏视口上。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `host` | `HTMLElement \| null`（必填） | - | 需要覆盖加载遮罩的目标宿主 DOM 元素；遮罩启用期间会将目标元素标记为 `aria-busy="true"`，释放后恢复该元素原有的 `aria-busy` 属性。 |
| `loading` | `boolean` | `false` | 是否激活并挂载遮罩层。 |
| `fullscreen` | `boolean` | `false` | 设为 `true` 时挂载到宿主所属文档 `body` 的全屏视口遮罩，并在激活期间锁定页面背景滚动。 |
| `background` | `string` | - | 自定义遮罩背景色（写入 `--c-loading-overlay-background-color`）。 |
| `type` | `'circle' \| 'wave' \| 'cube' \| 'rect' \| 'disappear'` | `'circle'` | 加载指示器类型。 |
| `size` | `ComponentSize \| number` | `'md'` | 加载指示器尺寸。 |
| `radius` | `string \| number` | - | 圆形指示器自定义半径。 |
| `color` | `string` | - | 自定义指示器与文案颜色。 |
| `hideIcon` | `boolean` | `false` | 是否隐藏指示器图形。 |

### LoadingOverlay 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `tip` | `ReactNode` | 遮罩层内展示的加载说明文案或节点。 |
