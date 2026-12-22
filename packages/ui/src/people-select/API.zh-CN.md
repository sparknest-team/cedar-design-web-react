## API

从 `@cedar-design/ui-react/people-select` 导入 `PeopleSelect`、`PeopleSelectProps` 和 `PeopleSelectInstance`。样式入口为 `@cedar-design/ui-react/people-select/style`。`PeopleSelectProps` 继承 `SelectProps` 的通用字段外观、交互属性与事件（不含 `fieldNames`、`creatable`）。

### PeopleSelect Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控人员标识（单选为字符串，多选为字符串数组）；受控模式以传入的 `value` 为准。 | `string \| string[] \| null` | `-` |
| `defaultValue` | 非受控初始选中值；非受控模式连续选择时会累积已选人员。 | `string \| string[] \| null` | 单选 `''`；多选 `[]` |
| `multiple` | 是否启用多选模式。 | `boolean` | `false` |
| `options` | 人员选项数组，或接收 `(query, { signal })` 的异步加载函数。 | `readonly PeopleSelectOption[] \| PeopleSelectOptionsLoader` | `-` |
| `filterable` | 是否启用搜索过滤。 | `boolean` | `true` |
| `filterOption` | 自定义本地候选匹配规则；使用加载函数时远程结果默认由数据源过滤。 | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | `-` |
| `caseSensitive` | 内置本地匹配是否区分大小写。 | `boolean` | `false` |
| `searchFields` | 本地搜索匹配的字段列表。 | `readonly ('label' \| 'value')[]` | `['label']` |
| `searchDelay` | 搜索通知与加载函数请求的防抖毫秒数（有限非负数）。 | `number` | `500` |
| `fallbackOption` | 配置人员目录缺少某个已选标识时的回退展示；可传布尔值或返回人员回退记录的函数。 | `boolean \| ((value: string) => PeopleSelectOption)` | `true` |
| `label` | 单选在目录尚未包含对应人员时的回退展示名称。 | `string` | `''` |
| `defaultText` | 目录缺少已选标识且关闭回退选项时的默认展示文本。 | `string` | `'-'` |
| `clearable` | 是否允许清空已选人员。 | `boolean` | `false` |
| `emptyValue` | 清空操作提交的值或返回值工厂。 | `PeopleSelectValue \| (() => PeopleSelectValue)` | `-` |
| `emptyValues` | 视为未选空值的列表，默认继承表单或 `[undefined, null, '']`。 | `readonly unknown[]` | `-` |

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `editMode` | 编辑模式，支持直接编辑或单击、双击弹层编辑，未指定时继承表单上下文。 | `'direct' \| 'click' \| 'dblclick'` | `-` |
| `needConfirm` | 延迟编辑模式下是否需要确认后才提交。 | `boolean` | `-` |
| `beforeCommit` | 延迟编辑提交前的守卫，接收 `({ value, previousValue }, done, context)`；可返回布尔值、Promise 或调用 `done`，并可通过 `context.signal` 取消异步工作。 | `FormBeforeFieldCommit` | `-` |
| `open` | 受控菜单或编辑弹层展开状态。 | `boolean` | `-` |
| `defaultOpen` | 非受控初始展开状态。 | `boolean` | `false` |
| `popupContainer` | 下拉菜单或编辑弹层的挂载容器。 | `PopupContainer` | `-` |
| `disabled` | 禁用状态；原生 `fieldset` 禁用时会取消交互触发的人员搜索，禁用期间仍可调用实例 `refresh()` 更新已选人员标签。 | `boolean` | `-` |
| `size` | 字段尺寸；省略时继承 `InputGroup` 或表单尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 字段表面变体；省略时继承 `InputGroup`，默认回退到 `'outline'`。 | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | 只读状态。 | `boolean` | `-` |
| `readPretty` | 是否以纯阅读态渲染，未指定时继承表单上下文。 | `boolean` | `-` |
| `emptyText` | 阅读态或标签态下无已选人员时的占位文案（最终回退为 `'-'`）。 | `string` | `-` |
| `isLabel` | 启用纯人员标签展示模式，不渲染选择输入框外壳。 | `boolean` | `false` |
| `showAvatar` | 是否在人员项与标签中显示头像。 | `boolean` | `true` |
| `showPhone` | 是否展示拨号联系按钮。 | `boolean` | `false` |
| `showChat` | 是否展示发起聊天按钮。 | `boolean` | `false` |
| `call` | 应用注入的拨打电话服务回调。 | `(person: PeopleSelectOption) => void \| Promise<unknown>` | `-` |
| `chat` | 应用注入的发起聊天服务回调。 | `(person: PeopleSelectOption) => void \| Promise<unknown>` | `-` |

### PeopleSelect Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderOption` | `(person: PeopleSelectOption) => ReactNode` | 自定义下拉列表中的人员候选行内容。 |
| `renderLabel` | `(person: PeopleSelectOption) => ReactNode` | 自定义字段中单个已选人员的标签内容。 |
| `renderRead` | `(scope: PeopleSelectReadSlotProps) => ReactNode` | 自定义阅读态与 `isLabel` 模式下的展示内容，参数包含 `{ value, person, people, text }`。 |
| `renderActions` | `(scope: PeopleSelectActionSlotProps) => ReactNode` | 自定义人员卡片/标签的联系操作区，参数包含 `{ person, disabled }`。 |
| `children` | `ReactNode` | 可选的声明式 `Select.Option` 子项，用于补充静态人员目录。 |

### PeopleSelect Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: PeopleSelectValue) => void` | 已提交人员值变化时调用，接收最新选值。 |
| `onChange` | `(value: PeopleSelectValue) => void` | 已提交人员值变化时调用，接收最新选值。 |
| `onOpenChange` | `(open: boolean) => void` | 下拉列表或编辑弹层展开状态变化时调用。 |
| `onSearch` | `(query: string) => void` | 搜索查询触发时调用。 |
| `onLoadError` | `(error: unknown, source: 'options') => void` | 远程人员加载失败时调用，第二个参数固定为 `'options'`。 |
| `onActionError` | `(error: unknown, action: 'call' \| 'chat') => void` | `call` 或 `chat` 联系动作抛出异常或返回被拒绝的 Promise 时调用，携带错误与操作类型。 |

### PeopleSelect Methods

通过 `ref` 获取 `PeopleSelectInstance` 实例调用以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦人员选择字段。 |
| `blur` | `() => void` | 移出人员选择字段焦点。 |
| `refresh` | `() => Promise<void>` | 取消等待执行的搜索，并使用空查询重新加载人员目录。原生 `fieldset` 禁用期间仍可调用 `refresh()` 更新已选人员标签。 |

## Types

```ts
import {
  PeopleSelect,
  type PeopleSelectAction,
  type PeopleSelectActionSlotProps,
  type PeopleSelectEmits,
  type PeopleSelectExpose,
  type PeopleSelectFallbackOption,
  type PeopleSelectInstance,
  type PeopleSelectOption,
  type PeopleSelectOptionsLoader,
  type PeopleSelectProps,
  type PeopleSelectReadSlotProps,
  type PeopleSelectRenderActions,
  type PeopleSelectSlots,
  type PeopleSelectValue,
} from '@cedar-design/ui-react'
```

```ts
export type PeopleSelectValue = string | string[] | null
export type PeopleSelectOptionsLoader = OptionsLoader<PeopleSelectOption>
export type PeopleSelectAction = (person: PeopleSelectOption) => void | Promise<unknown>
export type PeopleSelectFallbackOption = boolean | ((value: string) => PeopleSelectOption)
export type PeopleSelectRenderActions = (scope: PeopleSelectActionSlotProps) => ReactNode
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-people-select-avatar-border-radius` | `50%` | `border-radius` |
| `--c-people-select-avatar-size` | `24px` | `height`, `width` |
| `--c-people-select-content-gap` | `8px` | `gap` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-people-select-avatar-size: 24px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
