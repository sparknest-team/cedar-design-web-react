基本表单组件，在原生文本输入控件基础上进行了功能扩展，支持受控与非受控值模型、表单状态继承及组合使用。

默认长度按 UTF-16 码元计算（emoji 通常占 2）；默认截断不会拆开有效的代理对，边界不足时舍去整个字符。若需按用户感知字符（字素簇）计数和裁剪，请配套提供 `wordLength` 与 `wordSlice`；自定义裁剪结果由业务负责。

## 基础示例

### 表单控件尺寸对照

切换五档 `size` 和三种字段变体，比较 Input、Button、Select、日期时间及其他单行表单控件的高度、清空操作与不换行标签展示。使用输入法组合文字时保留正在输入的文本，组合完成前外部模型更新不会替换当前组合缓冲，组合结束后再按格式化和受控规则处理。

<demo src="../field-decorator/__demos__/ControlSizes.zh-CN.tsx"></demo>

输入框的基本用法。

<demo src="./__demos__/basic.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致，便于比较 `variant`（`filled`、`outline`、`standard`）与五档 `size`（`xs`、`sm`、`md`、`lg`、`xl`）的实际效果。

<demo src="./__demos__/appearance.zh-CN.tsx"></demo>

### 表单反馈

通过 FormItem 的 `feedback` 和 `validateStatus` 展示校验反馈。有外置 FormItem 标签时，Input 自动关闭内部浮动提示，避免重复标签。

<demo src="./__demos__/form-feedback.zh-CN.tsx"></demo>

### 浮动提示

`hint` 未设置时继承 `InputGroup`；独立使用的默认值为 `false`，有外置 FormItem 标签时关闭浮动提示。显式设置 `false` 使用原生 `placeholder`，显式设置 `true` 仍受外置标签抑制。

<demo src="./__demos__/floating-hint.zh-CN.tsx"></demo>

## 输入内容与布局

### 数字统计

设置 `maxLength` 可限制最大字数（支持有限非负数或 `{ length, errorOnly? }`，`0` 表示不限），配合 `showWordLimit` 显示字数统计。`errorOnly: true` 保留超限文本并显示错误外观；其余长度限制会在输入阶段截断。

<demo src="./__demos__/rules.zh-CN.tsx"></demo>

### 密码输入框

用于输入密码，支持通过 `visibilityToggle` 或受控 `visibility` + `onVisibilityChange` 切换明文显示。

<demo src="./__demos__/password.zh-CN.tsx"></demo>

### 前缀、后缀

通过 `prefix` 和 `suffix` 属性在输入框内添加前缀与后缀，或通过 `renderClearIcon` 自定义可访问的清空按钮。输入框继承局部或页面的阅读方向 `dir`，前后缀、清空操作和输入框组按阅读顺序排列。

<demo src="./__demos__/prefix-suffix.zh-CN.tsx"></demo>

### 输入框组合

通过 `InputGroup` 与 `InputGroupLabel` 组合输入框及外侧附加内容。可使用 FormItem 的 `htmlFor` 或 `aria-describedby` / `aria-label` 关联可见字段描述。

<demo src="./__demos__/group.zh-CN.tsx"></demo>

### 组合状态继承

`InputGroup` 统一传递 `size`、`variant`、`status`、`disabled`、`readOnly` 与 `hint`；子控件显式设置的值（包括 `false`）优先，`InputPassword` 和清空按钮同样遵循继承后的状态。

<demo src="./__demos__/group-state.zh-CN.tsx"></demo>

## 值模型与交互

### 默认值与双向绑定

`value` 是受控值，配合 `onValueChange` 更新；父组件提供的值优先（包括空字符串）。`defaultValue` 是非受控初始值，仅在首次挂载时读取，后续修改 `defaultValue` 不会重置已输入内容，重新挂载才会重新读取。配合 `modelModifiers={{ trim: true }}` 可在更新模型值时自动去除首尾空白。

<demo src="./__demos__/default-value.zh-CN.tsx"></demo>

### 清空按钮与手动删空

通过 `emptyValue={null}` 将清空动作的输出设为 `null`。点击清空图标时模型更新为 `null`；恢复初值后用 Backspace 删空时模型更新为空字符串 `""`，普通输入不会自动套用 `emptyValue`。

<demo src="./__demos__/empty-value.zh-CN.tsx"></demo>

### 交互状态对比

在同一输入框实例上切换禁用、只读和错误状态，已输入的内容会保留。恢复开关位于目标控件外；错误外观本身不会触发表单校验。

<demo src="./__demos__/state-lab.zh-CN.tsx"></demo>

### 主体与事件契约

输入时按 `onInput → onValueChange` 通知；清空时按 `onClear → onInput → onValueChange → onChange` 各通知一次，失焦或按 Enter 提交时触发 `onChange`。只读、禁用和输入法组合期间禁止清空；受控提议被父组件拒绝后自动恢复输入框显示内容。

<demo src="./__demos__/events.zh-CN.tsx"></demo>

### 提交前确认

字段提交支持 `beforeCommit({ value, previousValue }, done, { signal })` 异步或同步守卫：可返回 `boolean` / `Promise`，或调用 `done()` / `done(false)`。等待期间自动管理加载与锁定状态，取消后旧结果自动失效。

<demo src="./__demos__/commit-approval.zh-CN.tsx"></demo>

## 加载与等待

### 加载状态

切换 `loading` 与 `loadingMode`（`default` 指示器或 `line` 底部加载线）。手动加载期间仍可编辑输入；是否禁止编辑由 `disabled` / `readOnly` 单独控制。

<demo src="./__demos__/loading.zh-CN.tsx"></demo>
