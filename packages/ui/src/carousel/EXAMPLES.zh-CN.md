## 基础示例

### 基础用法

<demo src="./__demos__/BasicImages.zh-CN.tsx"></demo>

## 方向与布局

### 垂直轮播

<demo src="./__demos__/VerticalImages.zh-CN.tsx"></demo>

### 同时展示多项

<demo src="./__demos__/MultipleSlides.zh-CN.tsx"></demo>

### 居中展示

<demo src="./__demos__/CenteredSlides.zh-CN.tsx"></demo>

### 自动宽度

<demo src="./__demos__/AutoWidthSlides.zh-CN.tsx"></demo>

## 切换控件与效果

### 导航箭头

<demo src="./__demos__/NavigationArrows.zh-CN.tsx"></demo>

### 指示器样式与位置

<demo src="./__demos__/IndicatorComparison.zh-CN.tsx"></demo>

### 切换效果

<demo src="./__demos__/EffectComparison.zh-CN.tsx"></demo>

### 自定义指示器

<demo src="./__demos__/PageIndicators.zh-CN.tsx"></demo>

## 播放与交互

### 禁止循环

<demo src="./__demos__/NonLoopingImages.zh-CN.tsx"></demo>

### 自动播放

<demo src="./__demos__/PhotoAutoplay.zh-CN.tsx"></demo>

### 悬停暂停

<demo src="./__demos__/HoverPause.zh-CN.tsx"></demo>

### 悬停指示器切页

<demo src="./__demos__/HoverImages.zh-CN.tsx"></demo>

### 滚轮切页

<demo src="./__demos__/WheelImages.zh-CN.tsx"></demo>

### 键盘切页

<demo src="./__demos__/KeyboardImages.zh-CN.tsx"></demo>

### 切页事件

<demo src="./__demos__/ImageChange.zh-CN.tsx"></demo>

### 受控切页

<demo src="./__demos__/ControlledPage.zh-CN.tsx"></demo>

### 可交互的轮播内容

<demo src="./__demos__/EditableSlides.zh-CN.tsx"></demo>

## 生命周期

### 调度与激活

<demo src="./__demos__/PlaybackLifecycle.zh-CN.tsx"></demo>

### 拖动时切换布局

拖动一段距离并保持按下，等待每屏张数变为 2 再松开。当前页保持在第 1 页。之后重新拖动可正常切页。

<demo src="./__demos__/CarouselDragLayout.zh-CN.tsx"></demo>

### 暂停并更换幻灯片

暂停轮播后移除最后一页，恢复后使用已保存的实例导航。目标页超出当前范围时会停在最后一页。

<demo src="./__demos__/CarouselSuspension.zh-CN.tsx"></demo>

## 补充示例

### 行程轮播

使用箭头或键盘查看不同站点。

<demo src="./__demos__/CarouselDemo.zh-CN.tsx"></demo>

### 垂直方向

用上下方向键或沿竖轴拖动切页。

<demo src="./__demos__/CarouselVertical.zh-CN.tsx"></demo>

### 悬停切页

鼠标悬停指示器即可切换，点击仍可切换。

<demo src="./__demos__/CarouselHoverIndicators.zh-CN.tsx"></demo>

### 禁止循环

首尾不能继续翻页，对应箭头自动禁用。

<demo src="./__demos__/CarouselBoundaries.zh-CN.tsx"></demo>

### 键盘操作

聚焦轮播区后，左右键随阅读方向切换，Home 和 End 跳到首尾。

<demo src="./__demos__/CarouselKeyboard.zh-CN.tsx"></demo>

### 滚轮翻页

开启后，在轮播内容上滚动可切页。

<demo src="./__demos__/CarouselMousewheel.zh-CN.tsx"></demo>

### 切页事件

记录前后页码和操作来源。传入 event: false 可静默切页。

<demo src="./__demos__/CarouselChangeEvents.zh-CN.tsx"></demo>

### 居中展示

当前项居中，两边可以露出相邻项。

<demo src="./__demos__/CarouselCentered.zh-CN.tsx"></demo>

### 导航箭头

比较始终可用、悬停或聚焦时显示、隐藏三种模式。

<demo src="./__demos__/CarouselArrowModes.zh-CN.tsx"></demo>

### 悬停暂停

播放时切换悬停暂停，移开指针后重新计时。

<demo src="./__demos__/CarouselPauseOnHover.zh-CN.tsx"></demo>

### 自动播放

开启数字间隔自动播放，到达末页后停止。

<demo src="./__demos__/CarouselAutoPlay.zh-CN.tsx"></demo>

### 自定义指示器

通过渲染函数显示章节名称，使用 to 跳转。

<demo src="./__demos__/CarouselChapterLinks.zh-CN.tsx"></demo>

### 同时展示多项

同时显示两项，间距可使用百分比和 CSS 计算式。

<demo src="./__demos__/CarouselGalleryDemo.zh-CN.tsx"></demo>

### 受控页码

关闭接受请求后，可继续看到切页提议。

<demo src="./__demos__/ControlledCarousel.zh-CN.tsx"></demo>

### 切换效果

在相同内容上试用滑动、淡入淡出和卡片效果。

<demo src="./__demos__/CarouselEffects.zh-CN.tsx"></demo>

### 指示器样式和位置

可独立调整指示器的样式和位置。

<demo src="./__demos__/CarouselIndicatorModes.zh-CN.tsx"></demo>

### 自动尺寸

调整卡片尺寸并切换横向与竖向。

<demo src="./__demos__/AutoSizedCarousel.zh-CN.tsx"></demo>

### 页内交互内容

编辑备注，再离开并返回该页，检查输入内容是否保留。

<demo src="./__demos__/CarouselInteractiveSlide.zh-CN.tsx"></demo>

### 播放调度与显隐

在播放期间隐藏或卸载轮播。恢复后从新的间隔开始，旧计时不会补播。

<demo src="./__demos__/CarouselPlaybackLifecycle.zh-CN.tsx"></demo>
