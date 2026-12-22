用于页面、区块或容器的加载中状态，可作为独立指示器、包裹内容区域或通过 `LoadingOverlay` 挂载到既有容器。

## 基础示例

### 基础用法

显示独立加载指示器与提示文字，并通过状态区域通报加载信息。

<demo src="./__demos__/LoadingBasic.zh-CN.tsx"></demo>

## 外观与状态

### 加载图形、尺寸与颜色

对比相同加载状态下的图形类型（`type`）、尺寸（`size`）和颜色（`color`）；容器遮罩与覆盖层挂载用法保持独立。

<demo src="./__demos__/LoadingAppearance.zh-CN.tsx"></demo>

## 布局与排列

### 包裹内容

将内容作为 `Loading` 的子节点传入，通过 `loading` 切换介绍卡片上的加载遮罩。

<demo src="./__demos__/LoadingDemo.zh-CN.tsx"></demo>

## 内容与展示

### 加载指令

在 React 中通过 `LoadingOverlay` 的 `host` 属性将加载遮罩挂载到既有容器，保留宿主原有内容结构。两个示例分别维护加载状态，控件与宿主卡片通过 `Space` 纵向排列；关闭一个不会影响另一个遮罩。

<demo src="./__demos__/OverlayDemo.zh-CN.tsx"></demo>
