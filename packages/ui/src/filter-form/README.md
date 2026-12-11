# FilterForm 筛选表单

从 `@cedar-design/ui-react/filter-form` 导入 `FilterForm`，引入同路径下的 `/style`。每个字段的 `component` 可传 React 组件，也可传 `fieldMap` 中的注册名。注册项支持 `{ component, defaultProps }`，字段的 `props` 优先。编辑器接收 `value`，通过 `onChange(nextValue)` 提交值。字段路径支持嵌套对象和方括号下标，`visible: false` 隐藏该项并保留模型中的值。

| 属性 | 行为 |
| --- | --- |
| `value`、`defaultValue` | 接收外部筛选模型或初始化内部模型。每次字段编辑都通过 `onValueChange(model)` 通知父组件。 |
| `onChange(model, field)` | 默认在最后一次编辑后 500 毫秒通知。Enter 立即通知并取消待发通知。 |
| `changeDebounce` | 指定延迟毫秒数，设为 0 可立即通知。 |
| `fields[].autoEmitChange` | 设为 false 时，失焦后按指定延迟通知，Enter 仍立即通知。 |
| `collapsed`、`defaultCollapsed`、`onCollapsedChange` | 控制折叠状态。默认折叠，折叠时保留字段值。 |
| `collapsible`、`cols`、`gridProps` | 配置展开按钮、响应式列数及底层 Grid。 |
| `actions` | 自定义查询、重置等操作。可通过更新外部模型重置筛选。 |
| `rules`、`ref.current.formRef` | 透传 Form 校验规则，访问底层表单实例。实例的 resetFields 仅重置内部字段。 |

文档站的「项目筛选」示例可直接复制到已安装组件库的 React 项目。

## 完整示例

- [项目筛选](__demos__/FilterFormDemo.zh-CN.tsx)

可用 `FilterFormEmits` 声明模型更新、字段变更和折叠回调，用 `FilterFormSlots` 声明操作区内容。
