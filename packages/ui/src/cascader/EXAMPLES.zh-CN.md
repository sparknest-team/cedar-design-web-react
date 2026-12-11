## 基础示例

### 基本使用

<demo src="__demos__/BasicRegion.zh-CN.tsx"></demo>

### 配送区域与站点搜索

<demo src="__demos__/CascaderDemo.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

<demo src="__demos__/FieldAppearance.zh-CN.tsx"></demo>

### 表单控件尺寸对照

<demo src="../field-decorator/__demos__/ControlSizes.zh-CN.tsx"></demo>

## 选择模式与路径

### 多选地区

<demo src="__demos__/MultipleRegions.zh-CN.tsx"></demo>

### 独立选择父子项

<demo src="__demos__/StrictRegions.zh-CN.tsx"></demo>

### 完整路径

<demo src="__demos__/RegionPaths.zh-CN.tsx"></demo>

### 单选、多选与路径模型

<demo src="__demos__/SelectionModes.zh-CN.tsx"></demo>

### 重试即时选择

连选两次南区。第一次保存被拒绝后，弹层恢复已保存路径。第二次选择会保存两条路线。

<demo src="__demos__/PickupRouteDraft.zh-CN.tsx"></demo>

### 严格选择模式

勾选父项可选中所有可用子项。开启严格模式后再次勾选父项，仅保存父项自己的值。

<demo src="./__demos__/StrictBranchSelection.zh-CN.tsx"></demo>

### 清空已选地区

<demo src="__demos__/ClearRegion.zh-CN.tsx"></demo>

## 搜索与展示

### 搜索地区

<demo src="__demos__/FilterRegions.zh-CN.tsx"></demo>

### 自定义路径标签

<demo src="__demos__/FormatRegionLabel.zh-CN.tsx"></demo>

### 区分大小写

<demo src="__demos__/CaseSensitiveSearch.zh-CN.tsx"></demo>

### 输入法搜索

<demo src="__demos__/SearchComposition.zh-CN.tsx"></demo>

### 搜索结果变化时的焦点

在搜索框按 ↓ 键聚焦北港。用指针移除北港，再清空剩余结果。焦点先移到南港，随后回到搜索框。

<demo src="__demos__/CascaderSearchFocus.zh-CN.tsx"></demo>

## 交互与控制

### 交互状态切换

<demo src="__demos__/InteractiveStates.zh-CN.tsx"></demo>

### 禁用、只读与错误状态

<demo src="__demos__/FieldStates.zh-CN.tsx"></demo>

## 配置与组合

### 弹层定位与开关

<demo src="__demos__/PopupPlacement.zh-CN.tsx"></demo>

### 字段与图标触发

<demo src="__demos__/OpenTriggerTarget.zh-CN.tsx"></demo>

### 只从图标展开与控制弹层位置

<demo src="__demos__/PopupControl.zh-CN.tsx"></demo>

### 从自定义按钮打开选择面板

<demo src="__demos__/CascaderInlineMenu.zh-CN.tsx"></demo>

## 异步加载与回显

### 加载中

<demo src="__demos__/LoadingRegions.zh-CN.tsx"></demo>

### 子选项懒加载

<demo src="__demos__/load-more.zh-CN.tsx"></demo>

### 异步设备与 ID 回显

<demo src="__demos__/async-devices.zh-CN.tsx"></demo>

### 独立虚拟选择面板

聚焦首项后按向上方向键跳到末项，再按一次会跳过禁用的库区 58。可切换多选和路径保存，或展开按需加载的库区。

<demo src="__demos__/VirtualPanel.zh-CN.tsx"></demo>

### 替换正在加载的分支

打开港口并点击原泊位发起加载。替换选项后点击新泊位，先交付旧请求，再交付当前请求。界面只显示新泊位子项。

<demo src="__demos__/ChildSourceReplacement.zh-CN.tsx"></demo>
