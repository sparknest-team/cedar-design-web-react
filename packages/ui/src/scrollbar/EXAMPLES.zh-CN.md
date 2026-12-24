提供带自定义滚动条的可滚动区域。原生属性、`style`、`className` 与 `tabIndex` 作用于内层滚动视口，`outerClass` 与 `outerStyle` 作用于外层容器。

## 基础示例

### 基础用法

滚动条组件基本用法。用 Tab 聚焦视口后，可使用方向键或翻页键滚动。

<demo src="./__demos__/ScrollbarDemo.zh-CN.tsx"></demo>

## 外观与状态

### 滚动条类型

设置 `type` 属性改变滚动条展示方式，`track` 类型会在视口外侧显示可见滚动条轨道。

<demo src="./__demos__/ScrollbarType.zh-CN.tsx"></demo>

### 视口与轨道

原生属性、`style`、`className` 和 `tabIndex` 等应用到内层滚动视口；`outerStyle` / `outerClass` 应用到外层容器。外层可以比内层更宽，轨道仍沿内层视口定位并按同一长度计算滑块比例，不延伸到外层空白。`track` 模式在视口外预留轨道空间，`embed` 模式覆盖视口边缘；双轴交角和动态轴切换会重新测量，保留内容节点与原生滚动位置。轨道粗细读取现有 `--c-scrollbar-track-size` 的实际 CSS 尺寸，主题变化后重新计算。

```tsx
import { Scrollbar } from "@cedar-design/ui-react/scrollbar";

export function ViewportAndTrackExample() {
  return (
    <Scrollbar
      outerStyle={{ width: "100%" }}
      style={{ width: 300, maxWidth: "100%", height: 200, overflow: "auto" }}
      tabIndex={0}
      role="region"
      aria-label="可滚动示例"
    >
      <div style={{ width: 900, height: 600 }}>Content</div>
    </Scrollbar>
  );
}
```

## 生命周期与边界

### Thumb drag lifecycle / 滑块拖动生命周期

拖动期间停用视口、改变方向或调整滑块尺寸会结束当前拖动；非鼠标主键不启动拖动操作，点击轨道按一个滑块长度步进。重新激活视口后，需要再次按下才能启动新的拖动手势。

<demo src="./__demos__/ScrollbarThumbLifecycle.zh-CN.tsx"></demo>

### Scrollbar consumer lifecycle / 滚动条消费者生命周期

`scrollTo(0, 0)` 与单轴 `0` 是合法坐标，复位到零位置会同步更新滑块偏移；横向滚动遵循浏览器原生 `scrollLeft` 坐标。通过 React `Activity` 隐藏或卸载视口后，已保存的实例引用不会改动断开视口的滚动位置；恢复同一个保留视口后，可继续使用原引用发送滚动命令。

<demo src="./__demos__/ScrollbarLifecycle.zh-CN.tsx"></demo>
