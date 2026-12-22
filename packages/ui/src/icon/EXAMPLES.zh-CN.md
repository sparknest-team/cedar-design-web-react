图标以独立 SVG React 组件提供。推荐按需导入使用；需要统一尺寸、颜色或旋转时，使用 `Icon` 容器包裹图标。

## 基础示例

### 基础用法

图标默认继承文字大小和颜色。设置 `size={40}` 可固定为 40px。

<demo src="./__demos__/IconBasic.zh-CN.tsx"></demo>

## 外观与状态

### 图标尺寸与颜色

比较相同图标的尺寸和颜色，旋转/动画与点击行为另行展示。

<demo src="./__demos__/IconAppearance.zh-CN.tsx"></demo>

## 内容与展示

### 旋转与持续旋转

`rotate` 设置静态角度，`spin` 开启持续旋转动画，两者可以组合使用。

<demo src="./__demos__/IconMotion.zh-CN.tsx"></demo>

### 全部图标

两端使用同一套规范名称。点击卡片复制独立按需导入示例。

<demo src="./__demos__/IconCatalogDemo.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义图标

在 `children` 内放入自定义 SVG，尺寸和颜色由 `Icon` 容器统一控制；关闭自定义图案后立即恢复当前注册图标。

<demo src="./__demos__/IconCustom.zh-CN.tsx"></demo>

### 接入 IconPark 自定义项目

IconPark 自定义项目生成的 **SVG Symbol JS** 或 **Web Component JS** 可直接作为 `Icon` 的 `children` 接入，无需逐个导出 SVG 或为每个图标生成独立 React 组件。

在应用的 HTML 入口（如 `index.html`）加载一次项目生成的 Symbol JS 后，即可通过 `<svg>` 与 `<use>` 引用页面中注入的 `<symbol>` 节点：

```tsx
import type { ComponentProps } from "react";
import { Icon as CIcon } from "@cedar-design/ui-react";
import "@cedar-design/ui-react/icon/style";

export function ProjectIcon({ symbol, ...props }: ComponentProps<typeof CIcon> & { symbol: string }) {
  return (
    <CIcon {...props}>
      <svg width="1em" height="1em" aria-hidden="true">
        <use href={`#${symbol}`} />
      </svg>
    </CIcon>
  );
}
```

`CIcon` 不内置远程资源加载；`name` 仅解析通过 `IconProvider` 注册的图标组件，传入 `children` 时优先渲染子内容，并由外层 `size`、`color`、`rotate` 与 `spin` 统一控制容器样式（图形内部需使用 `currentColor` 并保留生成产物中的 `viewBox`）。

## 交互与控制

### 点击事件

<demo src="./__demos__/IconButtonDemo.zh-CN.tsx"></demo>

### 动态名称

`name` 使用短横线名称（例如 `arrow-left`），仅查找当前 `IconProvider` 已注册的图标。传入 `children` 时优先显示子内容。

<demo src="./__demos__/IconDemo.zh-CN.tsx"></demo>

## 生命周期与边界

### 名称切换与生命周期

此示例使用 React 19.2 Activity。隐藏时可改变注册名称，恢复后显示最新图标。未注册名称显示为空。

<demo src="./__demos__/IconLifecycle.zh-CN.tsx"></demo>
