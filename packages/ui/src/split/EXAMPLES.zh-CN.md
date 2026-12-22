将容器分割成两个可拖拽调节尺寸的面板，支持通过 `size` 与 `onSizeChange` 受控管理面板尺寸。

## 基础示例

### 基础用法

拖动手柄调整导航宽度。第一个面板初始占一半，最窄 `80px`；横向 RTL 布局中它位于右侧。按 Tab 聚焦手柄，用方向键每次移动 `10px`，按住 Shift 移动 `50px`，Home 和 End 跳到两端。

<demo src="./__demos__/SplitBasic.zh-CN.tsx"></demo>

## 布局与排列

### 面板分割嵌套

面板分割可以横向与纵向嵌套组合使用，通过 `orientation="vertical"` 配置上下分割。

<demo src="./__demos__/SplitNestedLayout.zh-CN.tsx"></demo>
