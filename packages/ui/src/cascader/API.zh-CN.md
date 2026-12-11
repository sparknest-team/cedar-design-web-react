## Cascader API

从 `@cedar-design/ui-react/cascader` 导入 `Cascader`、`CascaderPanel` 及对应类型。按需样式入口为 `@cedar-design/ui-react/cascader/style`。

在直接编辑的可搜索字段中，打开层级面板后，可在搜索框按 `Enter` 展开当前分支或选择当前末级项，按 `↓` 可将焦点移入面板。在直接编辑面板内按 `Esc`，面板实际关闭后焦点会返回字段；若关闭回调已将焦点移到其他控件，则保留该焦点。可通过 `triggerProps.escToClose` 和 `triggerProps.restoreFocus` 分别独立关闭 `Esc` 关闭与焦点恢复。

弹层中的**清空搜索**会保留已选路径，并把焦点交回搜索框；使用远程选项时，空查询会替换排队中的搜索词。当前聚焦的搜索结果被移除或禁用时，焦点会移到可用结果或回到搜索框；若焦点已移到其他控件则保持原位。

原生 `fieldset` 禁用字段组时会关闭直输菜单（包括挂载在字段组外的菜单），并在直输和弹层编辑中中止远程候选请求、丢弃尚未完成的 `loadMore` 结果；重新启用后可重新打开非受控菜单，首个 `legend` 内的字段仍可操作。字段组禁用期间调用 `refresh()` 不会发出请求。

### Cascader 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `CascaderModel \| null` | - | 受控选中值；可为字符串、数字、由配置的值字段标识的对象，或路径/多选数组。 |
| `defaultValue` | `CascaderModel \| null` | - | 非受控初始选中值。 |
| `pathMode` | `boolean` | `false` | 路径模式：单选保存从根到当前选择的数组，多选保存多条路径组成的二维数组。 |
| `multiple` | `boolean` | `false` | 是否开启多选模式。 |
| `checkStrictly` | `boolean` | `false` | 严格选择模式，开启后父分支与子项可作为独立选择项互不联动。 |
| `options` | `readonly CascaderOption[] \| CascaderOptionsLoader` | - | 树形选项数组，或根候选异步加载函数 `(query, { signal })`。选项支持 `label`、`value`、`children`、`disabled`、`isLeaf`、`render`、`tagProps`。 |
| `fieldNames` | `CascaderFieldNames` | - | 映射选项对象中的 `label`、`value`、`children`、`disabled`、`isLeaf`、`render`、`tagProps` 字段名。 |
| `loadMore` | `CascaderLoader`（`(option: CascaderOption, done: (children?: readonly CascaderOption[]) => void) => void`） | - | 动态加载下一级分支：成功时将子项交给 `done(children)`，调用无参 `done()` 可结束等待且不缓存结果以允许重试。方向键触发加载且加载完成后焦点仍停在该分支时，焦点会移到首个可用子项（期间在该分支按 `Enter` 或空格会保留这次焦点移动）。分支加载器同步抛错时通过所属窗口报告异常并结束等待，尚未接收子项时可重试，抛错前已通过 `done` 交付的子项仍保留；在复用的 `options` 数组内替换节点并重渲染后，旧节点的加载结果会被丢弃。 |
| `loading` | `boolean` | `false` | 手动设置字段的加载等待状态。 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 加载指示样式（行内旋转指示器或底部进度线）。 |
| `expandTrigger` | `'click' \| 'hover'` | `'click'` | 分支展开触发方式；`'hover'` 由实际渲染在该选项内的内容触发。 |
| `expandChild` | `boolean` | `false` | 列面板中展开分支时是否自动继续展开已有子项的下一级首分支。 |
| `fallbackOption` | `boolean \| ((value: CascaderValue \| CascaderValue[]) => { value: unknown; label: string })` | `true` | 为当前选项树中缺失的已保存值提供回显标签或自定义回退对象。 |
| `formatLabel` | `(path: CascaderOption[]) => string` | - | 按选中项原始选项路径自定义字段回显文本格式。 |
| `emptyValues` | `readonly unknown[]` | - | 判定为空值的列表，覆盖继承的表单空值配置。 |
| `emptyValue` | `CascaderModel \| null \| undefined \| (() => CascaderModel \| null \| undefined)` | - | 清空字段时的输出值。直输模式下，若 `emptyValue` 工厂同步替换选值、禁用或移除字段，本次清空取消；弹层模式会保留清空回调期间写入的新草稿。多选清空始终保留已选的禁用路径（包括回调执行期间刚被禁用的路径）。 |
| `emptyText` | `string` | `'-'` | 阅读态（`readPretty`）下空值的回退展示文本。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | - | 编辑模式；默认使用直排锚定菜单（`'direct'`），设为 `'click'` 或 `'dblclick'` 启用延迟弹层编辑。 |
| `needConfirm` | `boolean` | - | 延迟编辑模式下是否需要确认才提交草稿（多选默认开启确认）；连续选择和移除均基于最新草稿计算。 |
| `beforeCommit` | `BeforeFieldCommit<CascaderModel \| null \| undefined>` | - | 延迟编辑提交前的守卫，接收本次提交值和上次提交值，可允许或阻止保存草稿。 |
| `open` | `boolean` | - | 受控面板或编辑器展开状态。关闭请求发出后，旧列和搜索结果不再响应激活操作；若父组件保持受控面板打开，后续交互仍正常生效。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始展开状态。 |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | 直排模式下指针点击打开菜单的区域，设为 `'icon'` 时仅点击字段右侧图标展开。 |
| `filterable` | `boolean` | `false` | 是否启用输入搜索过滤。 |
| `inputValue` | `string` | - | 受控搜索输入文本。 |
| `defaultInputValue` | `string` | `""` | 非受控初始搜索文本。 |
| `searchDelay` | `number` | `500` | 搜索触发延时（毫秒），应为有限非负数（无效值会在开发环境发出提示）。 |
| `searchFields` | `readonly ('label' \| 'value')[]` | `['label']` | 搜索时沿路径各节点匹配的字段名列表。 |
| `caseSensitive` | `boolean` | `false` | 内置路径搜索匹配是否区分大小写。 |
| `filterOption` | `(query: string, option: CascaderOption) => boolean` | - | 自定义节点搜索过滤函数。直接编辑的单选搜索中，方向键会跳过禁用结果移动高亮，`Enter` 选中最后高亮的路径。 |
| `searchOptionOnlyLabel` | `boolean` | `false` | 搜索结果列表中是否仅展示末级候选项自身标签（不拼接完整祖先路径）。 |
| `triggerProps` | `Partial<TriggerProps>` | - | 直排菜单的 `Trigger` 浮层配置（可用 `CascaderTriggerOptions` 约束边界）；嵌套的宽度与卸载设置可覆盖顶层对应属性。 |
| `popupContainer` | `PopupContainer` | - | 浮层挂载容器；显式指定的顶层容器优先于 `triggerProps.popupContainer`（包括 `false` 原地渲染）。 |
| `autoFitPopupWidth` | `boolean` | - | 下拉浮层是否跟随字段宽度。 |
| `unmountOnClose` | `boolean` | `false` | 面板关闭后是否销毁内部 DOM。 |
| `virtualListProps` | `ListVirtualListProps<CascaderOptionInfo> & { tabIndex?: number }` | - | 长列表列的虚拟滚动配置。虚拟列按键导航会在目标选项挂载就绪后移动焦点；等待期间若焦点移到其他控件或发生新的指针操作，待执行的焦点移动会自动取消。 |
| `disabled` | `boolean` | - | 是否禁用字段；未设置时继承分组或表单状态。 |
| `readOnly` | `boolean` | - | 是否只读；未设置时继承分组或表单状态。 |
| `readPretty` | `boolean` | - | 是否启用阅读态展示；未设置时继承表单状态。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | 字段尺寸，未设置时继承分组、表单或全局配置。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | - | 字段外观变体。 |
| `hint` | `boolean` | - | 是否启用浮动提示外观。 |
| `line` | `boolean` | `true` | 是否显示底部聚焦线。 |
| `textColor` | `string` | - | 自定义文字颜色。 |
| `focusColor` | `string` | - | 自定义聚焦态主题色。 |
| `blurColor` | `string` | - | 自定义非聚焦态边框/底线色。 |
| `textAlign` | `'left' \| 'center' \| 'right'` | - | 字段文本水平对齐方式。 |
| `error` | `boolean` | - | 是否显示错误状态外观。 |
| `placeholder` | `string` | - | 未选择时的占位提示文本。 |
| `clearable` | `boolean` | `false` | 是否允许点击清空已选值。 |
| `showTags` | `boolean` | `true` | 多选时是否以 `Tag` 标签展示已选项；设为 `false` 时使用分隔文本展示。 |
| `maxTagCount` | `number` | - | 多选最多直接展示的标签个数（非负整数，无效值会在开发环境提示）。 |
| `tagNowrap` | `boolean` | `false` | 多选标签是否单行不换行展示。 |
| `separator` | `string` | - | 多选文本分隔符。 |

### Cascader 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderOption` | `(option: CascaderOptionInfo) => ReactNode` | 根据规范化选项节点信息自定义候选项内容。 |
| `renderLabel` | `(item: CascaderTagItem) => ReactNode` | 自定义多选已选标签内容。 |
| `renderSelected` | `() => ReactNode` | 自定义替换字段内整个已选展示区。 |
| `renderRead` | `(scope: CascaderReadScope) => ReactNode` | 自定义阅读态（`readPretty`）展示内容，接收 `{ value, text }`。 |
| `empty` | `ReactNode` | 无候选项或无匹配搜索结果时的自定义空态内容。 |
| `prefix` | `ReactNode` | 字段前缀内容。 |
| `suffix` | `ReactNode` | 字段后缀内容。 |
| `loadingIcon` | `ReactNode` | 自定义加载状态图标。 |
| `renderClearIcon` | `(scope: ClearIconScope) => ReactNode` | 自定义清空按钮渲染函数。 |
| `renderArrowIcon` | `(state: { focus: boolean; menuOpen: boolean }) => ReactNode` | 自定义右侧下拉箭头渲染函数。 |
| `renderSearchIcon` | `() => ReactNode` | 自定义搜索状态图标渲染函数。 |

### Cascader 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: CascaderModel \| null \| undefined) => void` | 已提交的模型值更新时触发。直接编辑时，若选择回调关闭并重新打开列表，新列表会保持打开并使用本次自身的搜索词。 |
| `onChange` | `(value: CascaderModel \| null \| undefined) => void` | 已提交的选择值变化时触发，与 `onValueChange` 同步通知。 |
| `onOpenChange` | `(open: boolean) => void` | 下拉层级面板或延迟编辑器的展开状态变化时触发。 |
| `onInputValueChange` | `(value: string) => void` | 搜索输入词变化时触发，用于管理受控 `inputValue`。 |
| `onSearch` | `(value: string) => void` | 搜索查询触发（含防抖提交）时调用。 |
| `onClear` | `(event: MouseEvent<HTMLButtonElement>) => void` | 用户点击清空按钮执行清除时触发。 |
| `onLoadError` | `(error: unknown) => void` | 根候选异步加载函数失败时触发。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLElement>) => void` | 键盘按下时触发。直输搜索中，若 `Enter` 的回调移除或禁用了当前高亮项，或重新打开了菜单，再按一次 `Enter` 可从当前结果中选择。 |
| `onFocus` | `(event: FocusEvent<HTMLElement>) => void` | 字段获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLElement>) => void` | 字段失去焦点时触发。 |

### Cascader 实例方法

通过 `ref`（类型 `CascaderInstance` / `CascaderExpose`）调用以下实例方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦当前级联选择字段或活动编辑器。 |
| `blur` | `() => void` | 使当前级联选择字段或活动编辑器失焦。 |
| `refresh` | `() => Promise<void>` | 重新执行根候选加载函数获取最新选项；处于禁用的 `fieldset` 内时不会发出请求。 |

### CascaderPanel 属性

可通过具名导出的 `CascaderPanel` 或 `Cascader.CascaderPanel` 独立渲染级联列面板。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `options` | `readonly CascaderOption[]` | - | 级联树形选项数组。 |
| `value` | `CascaderModel` | - | 受控选中值。 |
| `defaultValue` | `CascaderModel` | - | 非受控初始选中值。 |
| `multiple` | `boolean` | `false` | 是否开启多选模式。 |
| `pathMode` | `boolean` | `false` | 是否以路径数组形式读写选中值。 |
| `checkStrictly` | `boolean` | `false` | 父子分支是否独立选择不联动。 |
| `expandTrigger` | `'click' \| 'hover'` | `'click'` | 分支列展开触发方式。 |
| `expandChild` | `boolean` | `false` | 展开节点时是否自动展开已存在的首条子分支。 |
| `fieldNames` | `CascaderFieldNames` | - | 选项字段名映射配置。 |
| `loadMore` | `CascaderLoader` | - | 异步按需加载子级分支选项。 |
| `virtualListProps` | `ListVirtualListProps<CascaderOptionInfo> & { tabIndex?: number }` | - | 列容器虚拟列表配置。 |

### CascaderPanel 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderOption` | `(option: CascaderOptionInfo) => ReactNode` | 自定义面板列内单个选项节点内容。 |
| `empty` | `ReactNode` | 面板无可用选项时的空态节点。 |

### CascaderPanel 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: CascaderModel) => void` | 面板选择变更时直接触发。 |
| `onChange` | `(value: CascaderModel) => void` | 面板选择变更时直接触发。 |

### CascaderPanel 实例引用

`ref`（类型 `CascaderPanelInstance`，即 `HTMLDivElement`）指向独立级联面板根 `div` 元素。
