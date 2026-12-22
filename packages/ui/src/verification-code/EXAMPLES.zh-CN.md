验证码输入，支持整码分配、格式化和表单继承。

## 基础示例

### 基础输入

键入四位取件码，接受完整值后触发 `onFinish` 显示完成状态。

<demo src="./__demos__/VerificationCodeDemo.zh-CN.tsx"></demo>

## 外观与状态

### 变体与掩码

对照不同变体外观，并对同一个值启用或关闭掩码显示。

<demo src="./__demos__/CodeAppearance.zh-CN.tsx"></demo>

### 外观组合

适用于分格验证码输入。调整变体与尺寸，用相同数据观察变化；内容保持一致，便于比较不同设置的实际效果。

<demo src="./__demos__/CodeAppearanceLab.zh-CN.tsx"></demo>

### 只读、禁用和错误

只读格可聚焦但不可修改，禁用格不响应交互，错误说明关联到验证码组。

<demo src="./__demos__/CodeStates.zh-CN.tsx"></demo>

## 数据与选项

### 粘贴、格式化和分隔符

粘贴带分隔符的文字，观察经 `pasteTransform`、`type` 与 `formatter` 过滤和格式化后的值。组件继承最近的 `dir="ltr|rtl"`，验证码字符始终按原字符串顺序展示、粘贴和移动焦点，外围 `align` 的 `start` / `end` 随阅读方向对齐。

<demo src="./__demos__/CodeFormatting.zh-CN.tsx"></demo>

## 交互与控制

### 交互状态切换

编辑方式依次取字段、FormItem、Form 的 `editMode`，默认 `direct`。弹出编辑时，确认保存草稿，取消保留原值；需要校验保存操作时可使用 `beforeCommit`，校验失败会保留编辑状态。

<demo src="./__demos__/CodeStateLab.zh-CN.tsx"></demo>
