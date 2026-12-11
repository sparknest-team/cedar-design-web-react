## 基础示例

### 基础编辑和表单提交

提交时通过原生 FormData 读取多行备注。

<demo src="./__demos__/TextareaDemo.zh-CN.tsx"></demo>

## 外观与状态

### 字段状态

用相同内容比较普通、只读、禁用和错误态。

<demo src="./__demos__/TextareaStatus.zh-CN.tsx"></demo>

### 外观对照

对照轮廓、填充样式和字号。

<demo src="./__demos__/TextareaAppearance.zh-CN.tsx"></demo>

## 内容与展示

### 长度限制和阅读方向

切换硬限制与仅报错模式。自定义计数和切分会保留完整的 Unicode 码点。

<demo src="./__demos__/TextareaLengthModes.zh-CN.tsx"></demo>

### 原生选区和受控输入

在中间输入字母，受控过滤会移除字母并恢复光标；换行照常。

<demo src="./__demos__/ParcelNumbersDemo.zh-CN.tsx"></demo>

## 自定义与插槽

### 前后缀与清空按钮

使用公开渲染参数自定义清空按钮，并从后缀控制焦点。

<demo src="./__demos__/TextareaSlotsDemo.zh-CN.tsx"></demo>

## 交互与控制

### 交互状态

切换只读、禁用与错误外观。

<demo src="./__demos__/TextareaInteractionStates.zh-CN.tsx"></demo>

### 自适应高度

对比两种盒模型，并在三行和六行上限之间切换。

<demo src="./__demos__/TextareaAutoSizeModes.zh-CN.tsx"></demo>

### 多行草稿和确认

从外部聚焦并选中文本，再编辑、确认或撤销。

<demo src="./__demos__/HandoverNotesDemo.zh-CN.tsx"></demo>

### 输入与提交事件

比较输入、清空和失焦时收到的事件。

<demo src="./__demos__/TextareaEventLog.zh-CN.tsx"></demo>

## 值模型与交互

### 动态空值

更改空值工厂影响下一次清空，更改空值集合只影响显示。

<demo src="./__demos__/TextareaEmptyValues.zh-CN.tsx"></demo>
