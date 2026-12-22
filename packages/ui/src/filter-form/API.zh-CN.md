## API

从 `@cedar-design/ui-react/filter-form` 导入 `FilterForm`、`FilterFormProps`、`FilterFormInstance` 及字段类型，从 `@cedar-design/ui-react/filter-form/style` 导入样式。

使用 React `Activity` 隐藏已挂载的筛选表单时，会取消待发送的防抖变更通知；隐藏期间到达的字段回调不会改动当前查询草稿。

### FilterForm Props

除下表自有属性外，还支持透传 `FormProps` 的布局与继承字段配置（不含 `model`、`onModelChange`、`defaultValue`、`children`）。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `fields` | 字段声明列表，每项可直接指定控件组件或 `fieldMap` 中已注册的名称（未注册名称会自动跳过）。将 `fields[].autoEmitChange` 设为 `false` 时，常规输入编辑会推迟到失焦时再触发 `onChange`。隐藏字段（`visible: false`）仍保留其模型值。 | `FilterFormField[]` | `[]` |
| `fieldMap` | 自定义字段控件名称到组件（或 `{ component, defaultProps }`）的注册映射表。 | `FilterFormFieldMap` | `{}` |
| `value` | 受控外部筛选模型对象。 | `Record<string, unknown>` | - |
| `defaultValue` | 非受控初始筛选模型对象。 | `Record<string, unknown>` | `{}` |
| `changeDebounce` | 普通字段变更通知 `onChange` 的防抖延迟毫秒数；按 `Enter` 键会跳过防抖立即发布。 | `number` | `500` |
| `cols` | 筛选网格列数配置；响应式断点按表单所在文档的视口宽度计算。 | `number \| ResponsiveValue` | - |
| `gridProps` | 透传给底层布局 `Grid` 的附加配置。 | `GridProps` | - |
| `collapsible` | 是否提供展开/收起溢出筛选项的操作入口。 | `boolean` | `true` |
| `collapsed` | 受控折叠状态；父组件传入不同的 `collapsed` 值时会同步替换本地折叠状态。 | `boolean` | - |
| `defaultCollapsed` | 非受控初始折叠状态。 | `boolean` | `true` |
| `rules` | 传给底层 `Form` 的字段校验规则。 | `FormRules` | - |

### FilterForm Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `actions` | `ReactNode` | 筛选栏末尾附加的操作按钮或自定义控件区域。 |

### FilterForm Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(model: Record<string, unknown>) => void` | 任意字段编辑后立即触发，接收最新模型副本。 |
| `onChange` | `(model: Record<string, unknown>, field: string) => void` | 按 `changeDebounce` 防抖后（或按 `Enter` 立即、或 `autoEmitChange: false` 字段失焦后）触发，接收最新模型与变更字段名。 |
| `onCollapsedChange` | `(collapsed: boolean) => void` | 点击折叠/展开按钮切换折叠状态后立即触发。 |

### FilterForm Methods

`ref`（类型 `FilterFormInstance`）暴露只读属性 `formRef`（`FormInstance | null`），可通过 `ref.current.formRef` 访问底层 `FormInstance` 实例及其校验、重置方法。

## Types

```ts
import {
  FilterForm,
  type FilterFormEmits,
  type FilterFormExpose,
  type FilterFormField,
  type FilterFormFieldMap,
  type FilterFormFieldRegistration,
  type FilterFormInstance,
  type FilterFormProps,
  type FilterFormSlots,
} from '@cedar-design/ui-react'
```

```ts
export type FilterFormFieldMap = Record<string,Control|FilterFormFieldRegistration>
```

## CSS Variables

多列布局的操作区对齐可在 FilterForm 根节点覆盖 `--c-filter-form-action-offset`；单列 stacked 布局不增加顶部偏移。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-filter-form-action-offset` | `calc(1em * var(--c-form-line-height) + var(--c-form-vertical-label-margin-bottom))` | `padding-top` |
| `--c-filter-form-actions-gap` | `var(--c-sys-space-5)` | `gap` |
| `--c-filter-form-item-margin-bottom` | `0px` | `margin-bottom` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-filter-form-actions-gap: var(--c-sys-space-5);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
