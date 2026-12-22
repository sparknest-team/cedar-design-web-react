Paper 是承载内容的底层表面，提供背景、圆角、可选边框与阴影。不提供 `variant`、`status`、标题或内容结构，也不添加默认内边距；需要完整卡片结构时请使用 Card，仅需布局时使用 `div` 或 Space。

适用于自定义面板、表单分区、侧栏底板以及弹层内部表面。Paper 不负责弹层定位、焦点管理，也不会自动赋予按钮语义；交互内容请使用 Button 等语义组件。

## 基础示例

### 演示

对比默认、边框、阴影和圆形表面。内置动效遵循 `prefers-reduced-motion: reduce`：保留内容与状态反馈，关闭装饰性动画；自定义动画需由调用方适配该偏好。

<demo src="./__demos__/PaperBasic.zh-CN.tsx"></demo>

## 交互与控制

### 动态属性

边框与阴影独立切换；显式 `radius` 优先于 `round`，取消显式值后恢复圆形。Paper 不提供按钮语义，示例在内部使用 `CButton`，并由父级通过 `onClick` 统计冒泡的点击事件。

<demo src="./__demos__/PaperLive.zh-CN.tsx"></demo>
