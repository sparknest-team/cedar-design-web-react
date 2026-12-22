用于单行或多行文本截断省略，支持可选的点击/键盘展开交互与 `Tooltip` 悬浮提示。

## 基础示例

### 单行省略

<demo src="./__demos__/EllipsisSingle.zh-CN.tsx"></demo>

## 内容与展示

### 多行省略

通过 `lineClamp` 指定至少为 `1` 的最大显示行数（小数向下取整，非法值回退为单行模式）。默认开启 `Tooltip` 并支持 `Tab` 聚焦查看完整文本；正文推荐使用纯文本或无独立交互的行内内容。

<demo src="./__demos__/EllipsisMulti.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义提示

通过 `tooltipContent` 自定义悬浮提示内容，或向 `tooltip` 传入配置对象（传 `false` 可关闭提示）。

<demo src="./__demos__/EllipsisTooltip.zh-CN.tsx"></demo>

## 交互与控制

### 交互展开

设置 `expandTrigger="click"` 后可通过点击或键盘 `Enter` / `Space` 切换展开与收起。

<demo src="./__demos__/EllipsisDemo.zh-CN.tsx"></demo>

### 受控展开

结合 `expand` 与 `onExpandChange` 受控管理展开状态。

<demo src="./__demos__/EllipsisControlled.zh-CN.tsx"></demo>
