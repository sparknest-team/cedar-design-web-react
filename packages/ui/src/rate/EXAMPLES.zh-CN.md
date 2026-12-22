用于评分或打星的组件，支持鼠标点选与键盘操作。

## 基础示例

### 基础用法

评分组件基本用法。

<demo src="./__demos__/RateDemo.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="./__demos__/Appearance.zh-CN.tsx"></demo>

### 只读模式

通过设置 `readOnly` 属性让评分组件为只读状态。

<demo src="./__demos__/RateAppearanceStates.zh-CN.tsx"></demo>

### 自定义颜色

通过 `color` 可以自定义选中颜色，也可以传入对象按不同分值阈值定制颜色。

<demo src="./__demos__/RateThresholdColors.zh-CN.tsx"></demo>

## 内容与展示

### 尺寸与符号

通过 `size` 与 `gap` 控制评分图标尺寸和间距，或组合 `grading`、`character` 定制符号展示。

<demo src="./__demos__/RateSizesAndGrading.zh-CN.tsx"></demo>

### 半选

指定 `allowHalf` 来开启半分步长。

<demo src="./__demos__/RateHalfPoint.zh-CN.tsx"></demo>

### 评分总数与清除

比较评分上限和重复选择时的清除行为；半星精度、键盘输入与受控值保持独立。通过 `clearable` 允许重复点击当前分数清空；通过 `count` 配置评分项数量（支持大于 0 且不超过 1000 的有限数，向下取整且至少一项，超范围或非法值回退 5）。

<demo src="./__demos__/RateCountAndClear.zh-CN.tsx"></demo>

### 笑脸分级

通过 `grading` 使用固定五级表情评分。

<demo src="./__demos__/RateAppearanceDemo.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义评分字符

通过 `character` 渲染函数可将星星替换为其他字符，如表情、字母、数字、图标或文字。

<demo src="./__demos__/RateCharacters.zh-CN.tsx"></demo>

## 交互与控制

### 交互状态切换

适用于评分反馈。切换 `disabled` 与 `readOnly`，用相同数据观察变化；控制区始终可用，可随时恢复编辑。

<demo src="./__demos__/RateStateLab.zh-CN.tsx"></demo>

### 键盘与状态

Tab 聚焦评分控件，方向键调整分值，Home 清零、End 满分；只读仍可聚焦，禁用移出 Tab 序列。

<demo src="./__demos__/RateDirectionAndFocus.zh-CN.tsx"></demo>
