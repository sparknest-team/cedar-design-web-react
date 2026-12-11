## Tabs API

从 `@cedar-design/ui-react/tabs` 导入 `Tabs`、`TabPane`、`TabNav`、`TabsNavs`、`TabItem`、`TabsItems` 及相关类型（子组件同样挂载在 `Tabs.TabPane`、`Tabs.TabNav`、`Tabs.TabsNavs`、`Tabs.TabItem`、`Tabs.TabsItems` 上）。按需样式入口为 `@cedar-design/ui-react/tabs/style`。

外层原生 `fieldset` 处于禁用状态时，会阻止页签切换与编辑操作，并丢弃在禁用期间结束的触摸滑动手势。

### Tabs 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `TabsName` | `-` | 受控激活页签标识（`TabsName = string \| number`）。 |
| `defaultValue` | `TabsName` | `-` | 非受控模式下的初始激活页签标识。 |
| `variant` | `'line' \| 'card' \| 'outline' \| 'plain' \| 'capsule' \| 'enclosed'` | `'line'` | 页签外观风格。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `-` | 页签尺寸；未设置时继承全局配置。 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 页签栏排列方向（横向或纵向）。 |
| `indicatorPosition` | `'normal' \| 'reverse'` | `'normal'` | 选中指示条所处边缘位置。 |
| `activationMode` | `'automatic' \| 'manual'` | `'automatic'` | 键盘焦点激活模式。`automatic` 在键盘焦点到达目标页签后自动切换选中项；`manual` 仅移动焦点，需按确认键激活。调用方可在按键事件上调用 `preventDefault()` 取消默认键盘处理。 |
| `trigger` | `'click' \| 'hover'` | `'click'` | 指针切换触发方式（点击或悬停）。 |
| `tabListAriaLabel` | `string` | `-` | 页签列表（`role="tablist"`）的无障碍标签名称，用于说明选项卡列表用途。 |
| `justify` | `boolean` | `false` | 是否让页签项在可用空间内均匀分布。 |
| `scrollPosition` | `'auto' \| 'start' \| 'center' \| 'end' \| number` | `'auto'` | 激活页签在可滚动导航栏中的对齐位置，也支持传入有限数字像素偏移。 |
| `scrollButtons` | `boolean \| 'auto'` | `'auto'` | 是否显示导航滚动翻页按钮；`'auto'` 在溢出时按需显示。 |
| `editable` | `boolean` | `false` | 是否启用页签关闭与编辑交互，由父组件根据 `onDelete` / `onAdd` 事件更新页签列表。 |
| `showAddButton` | `boolean` | `false` | 是否在导航栏显示添加页签按钮。 |
| `autoSwitch` | `boolean` | `false` | 是否在处理 `onAdd` 添加事件后自动切换到最后一个可用页签。 |
| `lazyLoad` | `boolean` | `false` | 是否仅在页签首次激活时才挂载对应面板内容。 |
| `destroyOnHide` | `boolean` | `false` | 非活动面板隐藏后是否卸载其内容节点。 |
| `hideContent` | `boolean` | `false` | 是否隐藏所有面板内容区（仅渲染页签导航）。 |
| `animation` | `boolean` | `false` | 是否启用面板切换过渡动画。 |
| `swipeable` | `boolean` | `false` | 是否启用面板区触摸滑动切换；起始手指完成横向滑动时会切换到该方向的下一个可用页签。 |
| `itemClass` | `string` | `-` | 作用于各个面板项的类名。 |
| `itemStyle` | `CSSProperties` | `-` | 作用于各个面板项的内联样式。 |
| `itemWrapperClass` | `string` | `-` | 作用于面板外层包裹容器的类名。 |
| `itemWrapperStyle` | `CSSProperties` | `-` | 作用于面板外层包裹容器的内联样式。 |
| `tabClass` | `string` | `-` | 作用于各个页签导航项的类名。 |
| `tabStyle` | `CSSProperties` | `-` | 作用于各个页签导航项的内联样式。 |

### Tabs 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `TabPane` 声明式组合节点，或分离布局下的 `TabsNavs` 与 `TabsItems` 等子内容。 |

### Tabs 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(name: TabsName) => void` | 请求切换页签时首先触发，报告提议的页签名称。 |
| `onChange` | `(name: TabsName) => void` | 页签切换时在 `onValueChange` 之后触发，报告目标页签名称。 |
| `onTabClick` | `(name: TabsName, event: Event) => void` | 点击页签时触发，另行报告被点击的页签名称与原生事件。 |
| `onAdd` | `(event: Event) => void` | 点击添加按钮时触发。 |
| `onDelete` | `(name: TabsName, event: Event) => void` | 点击或键盘触发页签关闭按钮时触发。 |

### Tabs 实例引用

`ref`（类型 `TabsInstance`，即 `HTMLDivElement`）指向 `Tabs` 根容器元素。

### TabPane 属性

`TabPane`（或 `Tabs.TabPane`）同时声明页签导航项与对应面板内容。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `TabsName` | `-` | 必填，页签与面板的唯一标识。 |
| `disabled` | `boolean` | `false` | 是否禁用该页签。 |
| `closable` | `boolean` | `true` | `Tabs` 开启 `editable` 时，该页签是否显示关闭控件。 |
| `itemVertical` | `boolean` | `false` | 页签内图标与标题是否纵向堆叠排列。 |
| `lazyLoad` | `boolean` | `-` | 单独覆盖该面板的按需挂载配置；未传时继承 `Tabs` 的 `lazyLoad`。 |
| `destroyOnHide` | `boolean` | `-` | 单独覆盖该面板隐藏后是否卸载；未传时继承 `Tabs` 的 `destroyOnHide`。 |

### TabPane 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 页签导航标题内容。 |
| `icon` | `ReactNode` | 页签前置图标节点。 |
| `children` | `ReactNode` | 页签对应的面板内容。 |

### TabPane 实例引用

`ref`（类型 `TabPaneInstance`，即 `HTMLDivElement`）指向该面板的根 DOM 元素。

### TabNav 属性

分离布局下通过相同的 `name` 将 `TabNav`（`Tabs.TabNav`）与 `TabItem`（`Tabs.TabItem`）配对关联。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `TabsName` | `-` | 必填，页签唯一标识，用于关联同名的 `TabItem`。 |
| `disabled` | `boolean` | `false` | 是否禁用该页签导航项。 |
| `closable` | `boolean` | `true` | `Tabs` 开启 `editable` 时，该页签是否可关闭。 |
| `itemVertical` | `boolean` | `false` | 页签内图标与标题是否纵向排列。 |

### TabNav 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 页签标题内容。 |
| `icon` | `ReactNode` | 页签前置图标节点。 |
| `children` | `ReactNode` | 自定义页签内部节点内容。 |

### TabNav 实例引用

`ref`（类型 `TabNavInstance`，即 `HTMLDivElement`）指向页签导航项根 DOM 元素。

### TabItem 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `TabsName` | `-` | 必填，面板唯一标识，用于关联同名的 `TabNav`。 |
| `lazyLoad` | `boolean` | `-` | 单独覆盖该面板的按需挂载配置。 |
| `destroyOnHide` | `boolean` | `-` | 单独覆盖该面板隐藏后是否卸载。 |

### TabItem 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 面板主体内容。 |

### TabItem 实例引用

`ref`（类型 `TabItemInstance`，即 `HTMLDivElement`）指向面板根 DOM 元素。

### TabsNavs 渲染属性

`TabsNavs`（`Tabs.TabsNavs`）在分离布局中组织独立的页签导航栏。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `TabNav` 子节点集合。 |
| `prefix` | `ReactNode` | 导航栏起始处的前缀内容。 |
| `suffix` | `ReactNode` | 导航栏末尾处的后缀内容。 |
| `addIcon` | `ReactNode` | 自定义添加页签按钮图标。 |

### TabsNavs 实例方法

`TabsNavs` 的 `ref`（类型 `TabsNavsInstance` / `TabsNavsExpose`）暴露以下实例方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `resize` | `() => void` | 重新测量导航栏滚动溢出状态与选中指示条位置。 |

### TabsItems 渲染属性

`TabsItems`（`Tabs.TabsItems`）在分离布局中组织独立的面板容器。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `TabItem` 子节点集合。 |

### TabsItems 实例引用

`ref`（类型 `TabsItemsInstance`，即 `HTMLDivElement`）指向面板组外层根 DOM 元素。
