提供页码切换、每页条数选择与跳页导航，支持按容器宽度自适应切换简洁布局。

## 基础示例

### 基础与双向绑定

<demo src="./__demos__/PaginationDemo.zh-CN.tsx"></demo>

## 外观与状态

### 五档尺寸与阴影

<demo src="./__demos__/Sizes.zh-CN.tsx"></demo>

### 禁用与单页隐藏

<demo src="./__demos__/Disabled.zh-CN.tsx"></demo>

## 分页模式与信息

### 简洁模式

简洁和窄屏模式直接使用当前页输入框跳页。自定义页码、省略按钮与跳页前后缀渲染仅用于完整模式。

<demo src="./__demos__/Simple.zh-CN.tsx"></demo>

### 更多页码与省略跳转

使用 Tab 聚焦页码或省略按钮，再按 Enter 或空格操作。当前页带有 `aria-current="page"`，省略按钮可跨页跳转。

<demo src="./__demos__/PageWindow.zh-CN.tsx"></demo>

### 总数、每页条数与跳页

输入页码后按 Enter 或移开焦点即可跳页。超出范围的整数会跳到最近的有效页，其他无效输入恢复为当前页。

通过 `pageSizeProps.placement` 设置条数选择器的弹出方向，默认 `bottom-start`；空间不足时自动调整，不改变分页器自身的布局。

<demo src="./__demos__/AuxiliaryControls.zh-CN.tsx"></demo>

## 条数、跳转与按钮

### 自定义分页按钮与样式

<demo src="./__demos__/CustomButtons.zh-CN.tsx"></demo>

## 响应式与数据变化

### 容器宽度与窄屏布局

容器宽度达到 `compactBreakpoint` 或更窄时，页码收起，仍可选择每页条数。设置 `responsive={false}` 可保留完整页码列表。

组件继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖；默认翻页图标跟随阅读方向，自定义渲染内容由业务决定方向。

<demo src="./__demos__/Responsive.zh-CN.tsx"></demo>

### 数据变化与自动调整

开启 `autoAdjust` 时，调整每页条数或数据总数变化会尽量保留原页面首条数据的位置。总数变为零时回到第一页；受控模式下由父组件接收页码更新。

<demo src="./__demos__/DataChanges.zh-CN.tsx"></demo>

### 完整功能交互

<demo src="./__demos__/FullFeatures.zh-CN.tsx"></demo>
