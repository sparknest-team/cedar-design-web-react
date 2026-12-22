InputNumber 用于编辑和提交业务数字。

- `value !== undefined` 表示受控，配合 `onValueChange` 更新；`defaultValue` 仅初始化非受控值。编辑草稿允许暂时不同于业务值；提交后若父组件拒绝更新，恢复到父组件值，外部回填不触发用户事件或校验。
- 默认在 Enter 或失焦时更新模型；`modelEvent="input"` 在输入完整数字时即时提议更新，但 `onChange` 仍在提交时触发，Enter 后再失焦不会重复提交。
- 清空获准后按 `onClear → onInput → onValueChange → onChange` 通知；默认清空值为 `undefined`，显式 `emptyValue` 可输出 `null` 或其他受支持数值。
- `-`、`.`、`1.` 等输入中间态在编辑期间保留；提交 `1.` 得到数字 `1`，单独符号恢复之前的业务值，非法文本、`NaN`、`Infinity` 不会写入业务值。
- 范围优先于精度：舍入后仍限制在 `min` / `max` 内，采用独立配置的 Decimal 运算避免浮点误差，模型值仍为 JavaScript `number`。
- `disabled`、`readOnly`、`size`、`variant` 与 `hint` 可从 `InputGroup`、`FormItem`、`Form` 继承，显式 `false` 可覆盖；外层已有 FormItem 标题时不重复显示浮动标签。
- 鼠标与触控均支持长按连续步进；移动端建议使用 `mode="button"` 增加触控面积，支持 `ArrowUp` / `ArrowDown` 步进与 `Enter` 提交。

## 基础示例

### 基础与状态

数字输入框的基础受控、步进与常用状态展示。

<demo src="./__demos__/InputNumberDemo.zh-CN.tsx"></demo>

## 外观与布局

### 外观组合

适用于数量、配额等数值输入。调整 `variant` 与 `size`，用相同数据观察不同外观组合的实际效果。

<demo src="./__demos__/NumberAppearance.zh-CN.tsx"></demo>

### 表单控件尺寸对照

切换五档 `size` 和三种字段变体，比较 InputNumber 与 Input、Button、Select、日期时间等单行表单控件的高度与对齐表现。

<demo src="../field-decorator/__demos__/ControlSizes.zh-CN.tsx"></demo>

### 三种布局

通过 `mode` 切换内嵌（`embed`）、双侧按钮（`button`）和纯输入（`input`）布局。数字输入继承容器 `dir`，增减按钮随阅读顺序排列，`ArrowUp` 增加、`ArrowDown` 减少的语义保持不变。

<demo src="./__demos__/Layouts.zh-CN.tsx"></demo>

### 五档尺寸与字段外观

展示五档尺寸与字段装饰选项的组合效果。

<demo src="./__demos__/FieldOptions.zh-CN.tsx"></demo>

## 数值输入与格式

### 数量控制与提交拦截

`disableInput` 只禁止手输与清空，按钮和方向键仍可步进；`disableIncrement` / `disableDecrement` 分别禁用对应方向，`incrementButton` / `decrementButton` 控制按钮显隐（隐藏方向同样不响应键盘步进），`press={false}` 关闭连续长按。`onStep(value, direction, event)` 仅在允许且实际改变数值的步进发生时触发，配合 `beforeCommit` 可在提交、步进或清空前执行异步审批。

<demo src="./__demos__/QuantityControls.zh-CN.tsx"></demo>

### 格式化与插槽

通过 `formatter` 与 `parser` 定制展示格式（不改变业务数值），并组合 `prepend`、`append`、`prefix`、`suffix`、`plus`、`minus` 与 `renderClearIcon`。

<demo src="./__demos__/FormattedQuantity.zh-CN.tsx"></demo>

### 小步长与范围边界

演示小数步长、精度舍入与 `min` / `max` 边界约束。

<demo src="./__demos__/NumberBoundaries.zh-CN.tsx"></demo>

### 空值标记与有效的 0

接口用 `-1` 表示未填写时，同时配置 `emptyValues` 与 `emptyValue`。初始输入框为空而模型仍为 `-1`；设为 `0` 时正常展示有效零值，清空再次返回 `-1`。

<demo src="./__demos__/EmptyMarkers.zh-CN.tsx"></demo>

## 交互与表单

### 交互状态切换

在同一实例上切换禁用、只读与错误状态，观察可编辑性与交互反馈；错误外观本身不会触发表单校验。

<demo src="./__demos__/NumberStates.zh-CN.tsx"></demo>

### 受控值与事件顺序

对比父组件接受更新与保持固定受控值时的事件触发顺序及回退表现。

<demo src="./__demos__/ControlledEvents.zh-CN.tsx"></demo>

### 表单继承

验证数字输入框在 Form 与 FormItem 中对 `disabled`、`readOnly`、`size` 及校验状态的继承与局部覆盖。

<demo src="./__demos__/FormInheritance.zh-CN.tsx"></demo>
