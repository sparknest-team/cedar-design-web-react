在同级相关内容区域之间切换；导航与内容面板共享同一套组件 API，桌面端与移动端通过主题变量保留视觉密度差异。

## 基础示例

### 最简单用法

最简单的写法只需要在 `CTabs` 中声明带 `title` 与唯一 `name` 的 `CTabPane`，导航与内容会自动生成。

<demo src="./__demos__/TabsDemo.zh-CN.tsx"></demo>

## 外观与状态

### 外观组合

适用于同级内容之间的切换。调整变体、尺寸，用相同数据观察变化；内容保持一致，便于比较不同设置的实际效果。

<demo src="./__demos__/Appearance.zh-CN.tsx"></demo>

## 外观与方向

### 外观变体与尺寸

通过 `variant`、`size` 和 `orientation` 切换标签页的外观、尺寸与排列方向。

<demo src="./__demos__/Variants.zh-CN.tsx"></demo>

### 方向与指示器位置

通过 `orientation` 设置横向或纵向布局，使用 `indicatorPosition` 调整指示器所在方向；还可以交换 `CTabsNavs` 与 `CTabsItems` 的声明顺序，将导航放在内容的另一侧。

<demo src="./__demos__/Position.zh-CN.tsx"></demo>

### 图标标签

通过 `icon` 属性为标签添加图标，配合 `itemVertical` 可以让图标与文字纵向排列。

<demo src="./__demos__/Icons.zh-CN.tsx"></demo>

### 自定义内容间距

通过 `itemStyle` 调整面板内容间距，也可以直接为 `CTabsNavs` 设置导航区域样式。

<demo src="./__demos__/Padding.zh-CN.tsx"></demo>

### 自定义内部样式

通过 `itemClass`、`itemStyle`、`itemWrapperClass`、`itemWrapperStyle`、`tabClass` 与 `tabStyle` 在 `CTabs` 上统一配置面板外层、内容内层和导航标签样式。

<demo src="./__demos__/CustomStyle.zh-CN.tsx"></demo>

## 导航与内容组合

### 仅导航

只需要标签导航时，无需编写内容组件；直接在 `CTabsNavs` 中声明 `CTabNav` 即可。

<demo src="./__demos__/Navigation.zh-CN.tsx"></demo>

### 完整组合

需要分别控制导航和内容时，可以组合使用 `CTabsNavs`、`CTabNav`、`CTabsItems` 和 `CTabItem`。

<demo src="./__demos__/SameSource.zh-CN.tsx"></demo>

### 导航附加内容

使用 `CTabsNavs` 的 `prefix`、`suffix` 和 `addIcon` 属性扩展导航区域。

<demo src="./__demos__/Suffix.zh-CN.tsx"></demo>

## 交互与动态标签

### 切换触发方式

`trigger` 支持点击（`click`）或悬浮（`hover`）切换；触摸设备始终使用点击操作。

<demo src="./__demos__/Trigger.zh-CN.tsx"></demo>

### 按需挂载内容

开启 `lazyLoad` 后，面板会在第一次激活时挂载，适合初始化成本较高的内容。

<demo src="./__demos__/LazyLoad.zh-CN.tsx"></demo>

### 动态增删标签

编辑模式支持增加和关闭标签，通过 `onAdd` 与 `onDelete` 由使用者维护标签数据。

<demo src="./__demos__/Editable.zh-CN.tsx"></demo>
