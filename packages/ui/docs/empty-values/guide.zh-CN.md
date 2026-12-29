## 先判断你要解决什么问题

| 业务需求 | 使用的属性 | 对应示例 |
| --- | --- | --- |
| 点击清空按钮后提交 `null`、`-1` 或组件允许的其他值 | `emptyValue` | 清空按钮与手动删空 |
| 后端接口返回 `-1` 时，界面显示“未选择”且无法通过必填校验 | `emptyValues` | 空值标记与必填校验 |
| 空字符串 `""` 代表合法的“全部”选项，不能被当成未选择 | `emptyValues` 排除 `""` | 合法空字符串选项 |
| 阅读态（`readPretty`）为空时显示 `"-"` 或 `"暂无"` | `emptyText` | 阅读空文案与配置继承 |

三个属性各司其职，互不推导：`emptyValue` 只决定一次清空动作的输出；`emptyValues` 只声明哪些值在展示与必填校验中被视为空；`emptyText` 只提供阅读态占位文案。阅读态渲染与空值识别不会反向回写业务模型，也不会改变组件的受控判定（详见[受控与非受控](doc:guide/controlled-uncontrolled)）。

## 按场景理解

### 清空按钮与手动删空

在输入框中点击清空图标，模型变为 `null`；恢复初值后使用 Backspace 删光文字，模型变为 `""`。下方模型输出通过 JSON 引号清晰区分空字符串与 `null`。

<demo src="../src/input/__demos__/empty-value.zh-CN.tsx"></demo>

手动输入或退格删除属于普通文本输入事件，不会自动调用 `emptyValue`。`Form` 重置（`reset`）则会恢复初始记录值，同样不等同于用户点击清空按钮。更多用法见 [Input 输入框](doc:components/input)。

### 合法空字符串选项

当“全部”选项的 `value` 为 `""` 时，选中它仍应显示为已选状态。此时将 `emptyValues` 设为 `[null, undefined]` 排除空字符串，并将 `emptyValue` 独立设为 `null`。点击清空后再选择“全部”，观察两种模型值的差异。

<demo src="../src/select/__demos__/SelectEmptyValues.zh-CN.tsx"></demo>

`Select` 默认保留合法的空字符串选项；显式配置 `emptyValues` 可让字段展示与表单 `required` 校验共享同一套判空口径。删除搜索框中的过滤词只会更新查询条件，不会清除已选值。更多用法见 [Select 下拉框](doc:components/select)。

### 空值标记与有效的 `0`

当后端接口用 `-1` 表示“未填写”时，将 `-1` 加入 `emptyValues`；若希望点击清空也返回 `-1`，再同时配置 `emptyValue={-1}`。初始界面显示为空白，但模型仍为 `-1`；设为 `0` 时正常显示有效数字 `0`，清空后重新回到 `-1`。

<demo src="../src/input-number/__demos__/EmptyMarkers.zh-CN.tsx"></demo>

`0` 和 `false` 默认都是有效业务值，切勿使用 `!value` 一刀切判空。`InputNumber` 手动删光后的提交仍遵循数值解析规则（可能输出 `undefined`），不会自动套用清空按钮的 `emptyValue`。更多用法见 [InputNumber 数字输入框](doc:components/input-number)。

### 接口空标记与必填校验

本例在 `Form` 层统一配置 `emptyValues={[null, undefined, -1]}` 供子字段继承，并为 `Select` 单独设置 `emptyValue={-1}`。先校验初始值，再选择部门并重新校验；点击清空后再次校验会准确触发必填错误。

<demo src="../src/form/__demos__/FormEmptyValuesValidation.zh-CN.tsx"></demo>

仅设置 `emptyValue={-1}` 不会把 `-1` 识别为空；仅在 `emptyValues` 中包含 `-1` 也不会改变原有的清空输出。`required` 在主动调用校验或配置的 `validateTrigger` 时机运行，不会仅因界面空白而在挂载瞬间报错。更多用法见 [Form 表单](doc:components/form)。

### 阅读空文案与配置继承

在阅读模式（`readPretty`）下，空字段按 **字段自身 > `FormItem` > `Form` > `"-"`** 的优先级解析占位文案，而有效数值 `0` 保持原样展示。切换 `Form` 级文案或切换阅读/编辑模式时，底层业务模型始终保持不变。

<demo src="../src/form/__demos__/FormReadingPlaceholders.zh-CN.tsx"></demo>

显式设置 `emptyText=""` 可渲染为空白；自定义 `renderRead` 渲染函数始终拥有最高优先级。`emptyText` 独立于编辑态输入框的 `placeholder`，绝不会作为校验值或表单提交数据发出。

## 配置规则与边界

### `emptyValues`：识别当前模型是否为空

- **继承与替换**：字段级 `emptyValues` 覆盖 `FormItem`，`FormItem` 覆盖 `Form`；配置数组采用**完整替换**而非合并。未配置时采用组件族默认规则：文本字段识别 `null`、`undefined`、`""`；选择与数值字段采用各自的 nullish 默认值。
- **比较语义**：标量使用 `includes` 比较，`0` 与 `false` 默认均为有效值；对象按引用相等比较，不做任意深比较。空数组 `[]` 始终视为空集合，而非空 `[null]` 不自动算空。

### `emptyValue`：清空动作产生什么值

- **默认值与工厂求值**：省略时保持各组件既有默认返回；需要显式输出 `undefined` 的组件（如 `InputNumber`、日期时间字段）请传 `emptyValue={() => undefined}`，直接传 `emptyValue={undefined}` 表示未配置覆盖。工厂函数仅在实际触发清空动作时求值。
- **与 `emptyValues` 解耦**：`emptyValue` 的返回值不会自动加入 `emptyValues`（例如清空恢复到 `0` 时，`0` 依然是有效数值）。

### 必填校验与受控所有权

- **校验边界**：显式配置 `emptyValues` 后，内置 `required` 规则遵循主字段的判空策略；自定义 `validator`、`min` / `max` 仍接收原始模型值。`false` 默认有效，因此“勾选同意协议”请将 `false` 显式列入该项 `emptyValues` 或使用自定义规则校验 `value === true`。
- **不干扰受控判定**：向 `emptyValues` 添加 `-1` 或移除 `undefined` 不会改变组件 `value !== undefined` 的受控所有权判定。
