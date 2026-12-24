将标题、说明、操作和正文组织为一个分区。适合详情页、抽屉和卡片内部。表单外的分区间距由父布局控制。放入 `Form` 后，分区自动跨整行并处理字段间距；父表单采用 `inline` 布局时，组内字段横排且允许换行。

## 基础示例

### 普通分区

设置 `variant="plain"` 可隐藏标题分隔线。

<demo src="./__demos__/SectionPlain.zh-CN.tsx"></demo>

### 带线分区

`heading-line` 是默认外观，在标题后绘制装饰线，附加操作可传入 `extra`。

<demo src="./__demos__/SectionLine.zh-CN.tsx"></demo>

### 描边分区与自定义标题

`title` 和 `description` 支持直接传入 `ReactNode`。开启 `showMarker` 显示强调色条，用 `headingLevel` 指定标题层级。

<demo src="./__demos__/SectionOutline.zh-CN.tsx"></demo>

### 行内表单分组

放在 `Form` 中时，`Section` 内的字段继承行内布局，空间不足时自动换行。需要标题色条时显式传入 `showMarker`。

<demo src="./__demos__/SectionInlineForm.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="./__demos__/Appearance.zh-CN.tsx"></demo>

### 分区尺寸、标题层级与内容

尺寸控制间距，`headingLevel` 对应实际的 `h1` 至 `h6`（默认为 `h4`）。标题、描述和正文可独立开关，也可切换外观、状态和色条位置；关闭「显示描述」会收起描述及其上方间距，关闭「显示正文」时移除正文容器及其间距。

<demo src="./__demos__/SectionSizes.zh-CN.tsx"></demo>
