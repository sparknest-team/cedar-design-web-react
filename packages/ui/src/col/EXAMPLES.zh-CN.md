24 栏 Flex 栅格。`Row` 管理间距与对齐，`Col` 管理列宽、偏移、排序与响应式配置。需要 CSS Grid 折叠与后缀时使用 `Grid`。

> **布局怎么选**
>
> - `Grid` + `Grid.Item`：适合表单分栏、卡片网格，需要统一列宽、跨列、响应式列数或折叠行与后缀时使用。
> - `Row` + `Col`：适合 24 栏 Flex 布局，需要水平/垂直对齐、控制换行、固定宽度与自适应宽度组合，或响应式排序时使用。`Row` 控制整行，`Col` 控制列宽、偏移和排序。
> - `Space`：适合按钮、标签、文字等简单排列，只需要间距、方向和对齐时使用；更自由的宽度分配可使用原生 Flex。

## 基础示例

### 列宽与偏移

调整 `span` 与 `offset` 并切换阅读方向，观察偏移从逻辑行内起点计算并在 RTL 下自动镜像。

<demo src="./__demos__/ColSpan.zh-CN.tsx"></demo>

## 布局与排列

### 弹性比例与固定宽度

通过 `flex` 在同一行比较 1:2 弹性比例与固定像素宽度的列。

<demo src="./__demos__/ColFlex.zh-CN.tsx"></demo>

### 响应式对象与隐藏恢复

使用断点对象配置 `span`、`offset` 与 `order`。基准 `span={0}` 时隐藏列，视口达到对应断点（`xs` 为基础，`sm` ≥576、`md` ≥768、`lg` ≥992、`xl` ≥1200、`xxl` ≥1600px）后按已配置字段覆盖并恢复显示。

<demo src="./__demos__/ColResponsive.zh-CN.tsx"></demo>

## 内容与展示

### 排序与零值恢复

切换 `offset` 和视觉 `order`，关闭后通过 `0` 恢复原位；`order` 仅改变视觉顺序，保持 DOM 与键盘阅读顺序不变。

<demo src="./__demos__/ColOrder.zh-CN.tsx"></demo>
