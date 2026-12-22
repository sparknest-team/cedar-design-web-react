## API

从 `@cedar-design/ui-react/split-button` 导入 `SplitButton`、`SplitButtonProps` 和 `SplitButtonInstance`，从 `@cedar-design/ui-react/split-button/style` 导入样式。

### SplitButton Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `buttonProps` | 透传给左侧主操作按钮的独立 `Button` 属性。主按钮点击时会先触发 `buttonProps.onClick`，再触发顶层 `onClick`。 | `ButtonProps` | - |
| `triggerButtonProps` | 透传给右侧菜单触发按钮的独立 `Button` 属性（包括通过 `aria-label` 或 `aria-labelledby` 自定义触发按钮的无障碍名称，未设置时默认使用本地化的更多操作文案）。 | `ButtonProps` | - |
| `disabled` | 同时禁用主操作按钮与菜单触发按钮。也可通过 `buttonProps.disabled` 或 `triggerButtonProps.disabled` 单独禁用其中一个按钮。 | `boolean` | `false` |
| `size` | 按钮组尺寸；省略时继承 `ConfigProvider` 尺寸或使用 `'md'`。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 按钮组外观变体。 | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'outline'` |
| `shape` | 分裂按钮组圆角形态。 | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `status` | 按钮组语义状态。 | `'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `color` | 按钮组自定义主色。 | `string` | - |
| `textColor` | 按钮组自定义文字颜色。 | `string` | - |
| `elevation` | 按钮组阴影海拔层级。 | `boolean \| number` | `false` |
| `open` | 受控控制下拉菜单的展开状态。 | `boolean` | - |
| `defaultOpen` | 非受控模式下菜单的初始展开状态。 | `boolean` | `false` |
| `trigger` | 下拉菜单的触发方式（如 `'click'`、`'hover'`、`'focus'`、`'contextMenu'`、`'manual'`）。 | `TriggerEvent \| readonly TriggerEvent[]` | `'click'` |
| `hideOnSelect` | 选中菜单项后是否自动关闭下拉菜单。 | `boolean` | `true` |
| `placement` | 下拉菜单相对于触发按钮的弹出方位。 | `TriggerPlacement` | `'bottom'` |
| `popupContainer` | 下拉弹层的挂载容器，传 `false` 时在原地渲染。 | `string \| HTMLElement \| false` | - |
| `popupMaxHeight` | 限制下拉菜单弹层的最大高度，可传布尔值或像素数值。 | `boolean \| number` | `true` |
| `popupClass` | 下拉菜单弹层容器的附加类名。 | `string \| readonly unknown[] \| Record<string, unknown>` | - |
| `offsetX` | 下拉菜单弹层水平方向偏移量。 | `number \| string` | `0` |
| `offsetY` | 下拉菜单弹层垂直方向偏移量。 | `number \| string` | `0` |

### SplitButton Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 左侧主操作按钮的文案或内容。 |
| `content` | `ReactNode` | 下拉菜单内容，通常使用 `MenuOption` 声明次要操作项。 |
| `icon` | `ReactNode \| ((open: boolean) => ReactNode)` | 右侧菜单触发按钮的图标。支持静态节点，或接收当前菜单展开状态 `open` 的渲染函数。 |

### SplitButton Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: React.MouseEvent<ButtonInstance>) => void` | 点击左侧主操作按钮时触发。 |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: React.MouseEvent<HTMLElement>) => void` | 选择下拉菜单中的菜单项时触发，依次接收选中值、选项数据和点击事件。 |
| `onOpenChange` | `(open: boolean) => void` | 下拉菜单请求切换显隐状态时触发，接收目标可见状态。 |

### SplitButton Methods

通过 `ref` 获取 `SplitButtonInstance` 命令式实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 命令式打开下拉菜单。即使预先保存了 `open` 方法引用，调用时也会检查菜单触发按钮当前的最新禁用状态。 |
| `close` | `() => void` | 命令式关闭下拉菜单。 |
| `resize` | `() => void` | 重新测量并更新下拉菜单弹层定位。 |

## Types

```ts
import {
  SplitButton,
  type SplitButtonActionProps,
  type SplitButtonInstance,
  type SplitButtonProps,
} from '@cedar-design/ui-react'
```

```ts
export type SplitButtonActionProps = ButtonProps
```

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。 组合控件的外观复用 `button`、`menu` 的公共变量；共享变量可能同时影响同一 DOM 子树中的其他控件。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
