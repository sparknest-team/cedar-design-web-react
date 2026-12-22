在一组相关且互斥数据中，用户仅能选择一个选项。

分组示例覆盖父级接受/拒绝更新、只读和异步选项回显；移除选项不会清空业务值。示例外层 `Space` 的纵向布局使用 `direction="column"`，与选择组自身的 `orientation="vertical"` 分开理解。

## 基础示例

### 基本使用

单选框的基本用法。

<demo src="./__demos__/RadioDemo.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="./__demos__/Appearance.zh-CN.tsx"></demo>

## 分组与布局

### 单选组声明方式

比较子项与 `options` 声明，选择不同项观察组值；自定义字段与异步数据仍单独展示。

<demo src="./__demos__/GroupDeclarations.zh-CN.tsx"></demo>

### 单选框组方向

单选组继承来源 `dir`。RTL 的左右方向键按可见方向移动，跳过禁用项；上下键、Home/End 保持逻辑顺序。普通与分段式单选组均保留单一 Tab 入口，方向切换不修改已选业务值。

通过设置 `orientation="vertical"` 可以展示竖直的单选框组。

<demo src="./__demos__/VerticalLayout.zh-CN.tsx"></demo>

### 分段类型的单选框组

通过指定 `variant="enclosed"`（矩形围合分段）、`variant="capsule"`（胶囊圆角分段）或 `variant="outline"`（紧贴线框按钮），可以显示分段或按钮式单选框组。

<demo src="./__demos__/ButtonGroup.zh-CN.tsx"></demo>

### 布局

使用 `Radio.Group` 传入 `Radio` 配合 `Grid` 组件实现灵活布局。

<demo src="./__demos__/GridLayout.zh-CN.tsx"></demo>

### 分组状态与只读

`value !== undefined` 表示受控，父级不回写时保留原值；`defaultValue` 只初始化非受控值。分组内只由 `Radio.Group` 触发 `onValueChange` 与 `onChange(value, event?)`，并通知 `FormItem` 一次，子项不重复发值变化回调。

原生输入的选中值、ARIA 状态和选中样式与值模型保持一致。受控分组拒绝选择时，同时恢复原选中项和被点击项；标签、Enter 和空格激活各只提出一次更新。`Radio.Group` 的 `disabled`、`readOnly`、`status` 未设置时继承表单，显式值可以覆盖表单；子项不能绕过分组的禁用或只读限制。

<demo src="./__demos__/GroupState.zh-CN.tsx"></demo>

### 分段尺寸

支持 `variant="capsule"`、`variant="enclosed"` 与 `variant="outline"`。`Radio.Group` 的 `size` 支持 `xs / sm / md / lg / xl`，联动调整分段高度、字号、内边距与最小宽度比例；普通圆形 `Radio` 不随 `size` 缩放。未设置时继承表单或全局尺寸，最终默认为 `md`。分组的 `variant` 优先于子项。

<demo src="./__demos__/ButtonSizes.zh-CN.tsx"></demo>

## 选项与值模型

### 独立值模型与方法

`Radio` 的值为 `string | number | boolean | null`，`null` 表示未选中；重复点击已选项不会取消，父级可传入 `null` 清空。使用 `defaultValue` 初始化非受控值；受控提议被拒绝时保持原值。用户选择依次触发 `onValueChange` 与 `onChange(value, event?)`，命令式调用的 `event` 为 `undefined`。

实例引用提供 `select()`、`focus(options?)`、`blur()`。禁用时禁止选择和聚焦，只读时允许聚焦但禁止改值。Enter 按下与空格释放激活当前控件，长按不重复激活，失焦或停用会取消待处理的空格操作。

<demo src="./__demos__/ControlValue.zh-CN.tsx"></demo>

### 选项数据与标签

支持原始值或对象选项。`fieldNames` 映射 `label / value / disabled / readonly`；只读选项允许聚焦但不能改值。`renderLabel` 接收 `{ data, checked }`，优先于选项对象上的标签渲染函数；`data` 为保留业务字段的归一化副本，不修改输入对象，未提供标签时显示值的文本。

显式传入 `options` 时替代 `children`（包括 `[]`）；不传时使用子元素。选项值限字符串、有限数字或布尔值；缺失/非法值及同类型重复值被忽略（保留第一项）。`false`、`0`、`''` 和 `'0'` 是不同选项。`Radio.Group` 默认值为 `null`（未选中），外部传入 `null` 可清空。

<demo src="./__demos__/OptionData.zh-CN.tsx"></demo>

### 受控

独立 `Radio` 通过 `modelValue` 与 `onValueChange` 控制选中值（`Radio.Group` 通过 `value` 与 `onValueChange` 控制），未受控时可通过 `defaultValue` 设置初始值。

<demo src="./__demos__/ValueBinding.zh-CN.tsx"></demo>

## 交互与键盘

### 交互状态切换

调整禁用（`disabled`）、只读（`readOnly`）与错误语义状态（`status="danger"`），用相同数据观察变化。控制区始终可用，可随时恢复编辑；错误外观本身不会触发表单校验。

此外支持通过 `editMode`（`direct / click / dblclick`，未指定时继承 `FormItem`、`Form`，默认 `direct`）配置延迟编辑浮层，确认后才提交更新，取消或启用独立阅读态 `readPretty` 时丢弃草稿；可通过 `beforeCommit`、`open / defaultOpen / onOpenChange`、`renderRead`、`emptyValue` 以及异步 `options` 加载器与 `onLoadError` 进一步定制表单交互。

<demo src="./__demos__/InteractionStates.zh-CN.tsx"></demo>

### 键盘导航

Tab 进入已选项（没有已选项时进入第一个可用项）；方向键循环，Home / End 跳到首尾，跳过禁用项。只读项可聚焦但不改变值。导航仅作用于当前分组，不拦截面板内其他按钮的键盘事件。

<demo src="./__demos__/KeyboardGroup.zh-CN.tsx"></demo>

## 控件与内容定制

### 原生控件与自定义图标

底层使用原生 `input[type="radio"]`。`Radio.Group` 的 `name` 供原生表单提交，子项可覆盖；`aria-label` 等原生属性作用于内部 `input`，组件管理的 `type`、`checked`、`disabled`、`tabIndex` 不被外部覆盖。`checkedIcon` / `uncheckedIcon` 仅替换圆形图标，`renderRadio` 替换全部可见内容（无可见文本时需提供无障碍名称）。

<demo src="./__demos__/NativeControls.zh-CN.tsx"></demo>

### 自定义单选框

使用 `renderRadio` 自定义单选框的展示形态，例如可勾选标签或卡片单选框。

<demo src="./__demos__/TagAndCard.zh-CN.tsx"></demo>

## 异步选项

### 异步选项

开启“手动返回”后使用本地 `Promise` 模拟并发请求，连续加载并按不同顺序返回时仅当前请求版本可替换选项并结束加载；移除选项会使在途版本失效但保留业务选值。选项载入、移除和外部值更新均不会反向触发用户变更事件，重复选择当前值也不会重复触发 `onChange`。等待期间仍可用方向键操作已加载选项，并在相同值重新加载后保留焦点。

<demo src="./__demos__/AsyncSelection.zh-CN.tsx"></demo>
