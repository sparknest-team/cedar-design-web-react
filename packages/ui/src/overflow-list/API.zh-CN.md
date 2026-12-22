## API

可从 `@cedar-design/ui-react` 或 `@cedar-design/ui-react/overflow-list` 导入 `OverflowList` 及 `OverflowListProps`、`OverflowListInstance` 类型。按需加载样式时导入 `@cedar-design/ui-react/overflow-list/style`。

### OverflowList Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `min` | 最少保留的项目数。有限非负数向下取整，并限制在项目总数内；保留全部时项目可能超出可用宽度。 | `number` | `0` |
| `margin` | 项目之间的逻辑间距，单位为像素。项目本身的外边距仍生效。 | `number` | `8` |
| `from` | 从数据顺序的逻辑起点或终点开始折叠。RTL 改变布局方向，保留数据顺序。 | `'start' \| 'end'` | `'end'` |

- **可用宽度**：需为列表提供可测量的可用宽度；可用空间、项目尺寸和折叠指示内容宽度变化都可能触发重新测量。
- **隐藏项目状态**：被折叠的项目会卸载；需要跨折叠保留的输入草稿或业务状态应保存在父组件。
- **服务端渲染**：服务端渲染全部项目，客户端在测量实际布局后执行折叠。
- **样式覆盖**：列表使用布局属性和原生样式；默认折叠指示器使用 `Tag` 样式。

### OverflowList Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 列表子项。每个项目应有一个可测量的根元素和稳定的 `key`；`Fragment` 可用于组合多个项目。 |
| `renderOverflow` | `(scope: { number: number }) => ReactNode` | 自定义折叠数量指示内容。默认为显示 `+number` 的 `Tag` 标签。 |

### OverflowList Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(hidden: number) => void` | 测量后报告变化的折叠数量。首次出现折叠（非零）和后续恢复为零时都会通知。 |

### OverflowList Methods

公开属性类型为 `OverflowListProps`，`ref`（`OverflowListInstance`）指向列表原生根 `HTMLDivElement`。

## Types

```ts
import {
  OverflowList,
  type OverflowListInstance,
  type OverflowListProps,
} from '@cedar-design/ui-react'
```

```ts
export type OverflowListInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。 组合控件的外观复用 `tag` 的公共变量；共享变量可能同时影响同一 DOM 子树中的其他控件。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
