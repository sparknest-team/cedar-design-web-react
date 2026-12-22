用于展示多张图片或卡片等内容的循环轮播，支持手动切换与自动播放。页码从 `1` 开始，支持通过 `defaultValue` 非受控初始化或通过 `value` 与 `onValueChange` 受控管理。

`autoPlay` 的间隔是业务播放节奏而非 CSS 过渡时长：默认关闭，设为 `true` 时使用默认 `3000ms` 间隔，也支持传入毫秒数字或 `{ interval, hoverToPause }` 对象，在悬停、聚焦或页面隐藏时暂停。组件经 React `Activity` 隐藏或卸载时会取消旧计时任务并使命令式 `next` / `prev` / `to`、键盘和滚轮翻页失效，重新激活后按新周期重新计时。

## 基础示例

### 基础用法

<demo src="./__demos__/Basic.zh-CN.tsx"></demo>

## 方向与布局

### 垂直轮播

通过 `orientation` 属性控制轮播滑动方向，支持 `horizontal` 和 `vertical`。

<demo src="./__demos__/Vertical.zh-CN.tsx"></demo>

### 多图同屏

通过 `slidesPerView` 和 `spaceBetween` 控制每屏显示的轮播项数量及间距。受控模式下先触发 `onValueChange` 再触发 `onChange`，拒绝更新时视图保持在父级接受的 `value`。

<demo src="./__demos__/MultiSlides.zh-CN.tsx"></demo>

### centered-slides

通过 `centeredSlides` 将当前活动轮播项居中对齐，两侧可露出相邻项。

<demo src="./__demos__/CenteredSlides.zh-CN.tsx"></demo>

### auto-sized

将 `slidesPerView` 设为 `"auto"` 按子项自身宽度排布；开启 `centeredSlides` 后，拖动及动态增删、重排、调整尺寸时当前项均保持居中。

<demo src="./__demos__/AutoSized.zh-CN.tsx"></demo>

## 切换控件与效果

### 切换箭头

通过 `showArrow` 控制切换箭头的显示时机，支持 `always`、`hover`、`never`，桌面端默认 `always`。

<demo src="./__demos__/Navigation.zh-CN.tsx"></demo>

### 指示器样式与位置

所有指示器方案共用同一组幻灯片与受控页码 `value`，点击任一方案的指示器或翻页箭头会同步切换，对比 `dot`、`line`、`slider` 样式与 `top`、`outer` 位置。

<demo src="./__demos__/IndicatorComparison.zh-CN.tsx"></demo>

### 切换效果对比

在各预览中切换相邻项，比较淡入淡出（`fade`）与卡片式（`card`）过渡效果。

<demo src="./__demos__/EffectComparison.zh-CN.tsx"></demo>

### 自定义指示器

通过 `renderIndicator` 渲染函数自定义指示器，并调用 `to` 跳转到目标页。

<demo src="./__demos__/CustomIndicator.zh-CN.tsx"></demo>

## 播放与交互

### 禁止循环

通过 `loop={false}` 关闭循环轮播，到达首尾边界时对应翻页箭头自动禁用。

<demo src="./__demos__/ForbidLoop.zh-CN.tsx"></demo>

### 自动播放

通过 `autoPlay` 开启自动播放。传入 `true` 使用默认间隔 3000ms；传入数字则作为毫秒间隔。焦点进入轮播或取消勾选后停止自动播放。

<demo src="./__demos__/Autoplay.zh-CN.tsx"></demo>

### 悬停暂停自动播放

`autoPlay` 支持传入对象 `{ interval, hoverToPause }` 配置自动播放间隔与悬停暂停。

<demo src="./__demos__/AutoPlayHover.zh-CN.tsx"></demo>

### 悬停触发

通过 `trigger` 属性设置指示器的触发方式，支持 `click` 和 `hover`。

<demo src="./__demos__/Trigger.zh-CN.tsx"></demo>

### 鼠标滚轮控制

通过 `mousewheel` 属性开启鼠标滚轮切换，滚轮作用于轮播区域时切换页面而不滚动外层页面。

<demo src="./__demos__/Mousewheel.zh-CN.tsx"></demo>

### 键盘控制

通过 `keyboard` 属性开启聚焦后的键盘方向键及 `Home` / `End` 切换。

<demo src="./__demos__/Keyboard.zh-CN.tsx"></demo>

### 监听切换事件

通过 `onChange` 回调监听幻灯片切换事件。

<demo src="./__demos__/ChangeEvent.zh-CN.tsx"></demo>

### controlled

通过 `value` 与 `onValueChange` 受控管理页码，关闭“接受切换”后可观察切换提议而保持当前页不变。

<demo src="./__demos__/Controlled.zh-CN.tsx"></demo>

### interactive-content

输入框内的方向键、`Home` / `End` 和鼠标拖选文字保留原生编辑行为；拖动背景或聚焦轮播容器按方向键才切换页面，返回原页面仍保留已输入文字。

<demo src="./__demos__/InteractiveContent.zh-CN.tsx"></demo>

## 生命周期

### Scheduler lifecycle / 调度生命周期

结合 React `Activity` 在自动播放或循环过渡期间停用/激活或卸载/挂载轮播，恢复后重新计时且旧任务不会补播。

<demo src="./__demos__/SchedulerLifecycle.zh-CN.tsx"></demo>
