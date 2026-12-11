## 筛选表单 API

从 `@cedar-design/ui-react/filter-form` 导入 `FilterForm`、`FilterFormProps`、`FilterFormInstance` 及字段类型，从 `@cedar-design/ui-react/filter-form/style` 导入样式。

使用 React `Activity` 隐藏已挂载的筛选表单时，会取消待发送的防抖变更通知；隐藏期间到达的字段回调不会改动当前查询草稿。

### FilterForm 属性

除下表自有属性外，还支持透传 `FormProps` 的布局与继承字段配置（不含 `model`、`onModelChange`、`defaultValue`、`children`）。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `fields` | `FilterFormField[]` | `[]` | 字段声明列表，每项可直接指定控件组件或 `fieldMap` 中已注册的名称（未注册名称会自动跳过）。将 `fields[].autoEmitChange` 设为 `false` 时，常规输入编辑会推迟到失焦时再触发 `onChange`。隐藏字段（`visible: false`）仍保留其模型值。 |
| `fieldMap` | `FilterFormFieldMap` | `{}` | 自定义字段控件名称到组件（或 `{ component, defaultProps }`）的注册映射表。 |
| `value` | `Record<string, unknown>` | - | 受控外部筛选模型对象。 |
| `defaultValue` | `Record<string, unknown>` | `{}` | 非受控初始筛选模型对象。 |
| `changeDebounce` | `number` | `500` | 普通字段变更通知 `onChange` 的防抖延迟毫秒数；按 `Enter` 键会跳过防抖立即发布。 |
| `cols` | `number \| ResponsiveValue` | - | 筛选网格列数配置；响应式断点按表单所在文档的视口宽度计算。 |
| `gridProps` | `GridProps` | - | 透传给底层布局 `Grid` 的附加配置。 |
| `collapsible` | `boolean` | `true` | 是否提供展开/收起溢出筛选项的操作入口。 |
| `collapsed` | `boolean` | - | 受控折叠状态；父组件传入不同的 `collapsed` 值时会同步替换本地折叠状态。 |
| `defaultCollapsed` | `boolean` | `true` | 非受控初始折叠状态。 |
| `rules` | `FormRules` | - | 传给底层 `Form` 的字段校验规则。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `actions` | `ReactNode` | 筛选栏末尾附加的操作按钮或自定义控件区域。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(model: Record<string, unknown>) => void` | 任意字段编辑后立即触发，接收最新模型副本。 |
| `onChange` | `(model: Record<string, unknown>, field: string) => void` | 按 `changeDebounce` 防抖后（或按 `Enter` 立即、或 `autoEmitChange: false` 字段失焦后）触发，接收最新模型与变更字段名。 |
| `onCollapsedChange` | `(collapsed: boolean) => void` | 点击折叠/展开按钮切换折叠状态后立即触发。 |

### 实例引用

`ref`（类型 `FilterFormInstance`）暴露只读属性 `formRef`（`FormInstance | null`），可通过 `ref.current.formRef` 访问底层 `FormInstance` 实例及其校验、重置方法。
