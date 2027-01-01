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

两端使用同一套规范名称。搜索忽略首尾空格和大小写，清空后恢复全部图标；点击卡片复制独立按需导入示例。

<demo src="./__demos__/IconCatalogDemo.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义图标

在 `children` 内放入自定义 SVG，尺寸和颜色由 `Icon` 容器统一控制。

<demo src="./__demos__/IconCustom.zh-CN.tsx"></demo>

### 接入 IconPark 自定义项目

IconPark 自定义项目提供的 **SVG Symbol JS** 和 **Web Component JS** 都可以直接接入，不需要逐个导出 SVG，也不需要为每个图标生成 React 组件。它们是 SVG 资源方案，与通过 `@font-face` 加载文字字体不同。

`@cedar-design/icons-react` 提供的公共图标组件与自定义项目 JS 是不同的资源入口；安装公共图标包不会自动包含团队上传或维护的自定义图标。

| 方式 | 图标资源来源 | 使用方式 | 加载粒度 |
| --- | --- | --- | --- |
| SVG Symbol JS | 自定义项目生成的 JS | `children` 放入 `svg` / `use` | 该 JS 包含的图标集合 |
| Web Component JS | 自定义项目生成的 JS | `children` 放入自定义元素 | 以生成产物的实现为准，不能假定逐图标加载 |
| 独立 SVG React 组件 | 本地图标文件或组件包 | `children` 放入 React 图标组件 | 按模块导入，具体取决于打包配置 |

建议先使用 SVG Symbol：它可以复用 `Icon` 容器，并且不需要额外声明自定义元素的 JSX 类型。

**当前 API 边界：** `Icon` 没有 `symbol` 属性，也不会自动下载、注册或注入 IconPark 资源。本文通过 `children` 接入；`name` 只解析当前 `IconProvider` 已注册的图标组件，不能用于查找 Symbol ID 或 Web Component 图标名称。`children` 优先于 `name`。

#### SVG Symbol：加载项目 JS

从 IconPark 自定义项目复制 **SVG Symbol** 类型的 JS 地址，在业务应用的 HTML 入口加载一次。例如 Vite 应用的 `index.html`：

```html
<!-- 示例路径：替换为自定义项目生成的 JS 地址，或部署到此路径的本地副本 -->
<script src="/icons/project-symbol.js" defer></script>
```

脚本执行后，会在页面中注入带有 `symbol` 节点的 SVG 集合。组件库不内置业务项目地址；由应用决定使用远程地址还是随应用部署的静态文件。Web Component 和 Symbol 两种 JS 按选定方式加载即可，不需要为同一个图标集合同时引入两份。

#### SVG Symbol：引用图标

假设脚本注入了 `<symbol id="project-home" viewBox="0 0 48 48">`，可以这样使用。以下路径和 ID 均为示例，以实际生成产物为准：

```tsx
import { Icon } from "@cedar-design/ui-react/icon";
import "@cedar-design/ui-react/icon/style";

export function HomeSymbolIcon() {
  return (
    <Icon size={24} color="#1677ff">
      <svg width="1em" height="1em" aria-hidden="true">
        <use href="#project-home" />
      </svg>
    </Icon>
  );
}
```

`href` 指向页面中的完整 Symbol ID，包含 `#`。显示名称、组件库的 `name`、项目中的图标名称不一定等于 Symbol ID；不要自行添加或移除前缀，可在开发者工具中检查 `symbol[id]`。这里使用的是 JS 注入的页面内资源，不能写成 `href="项目.js#project-home"`。

`size` 控制外层字号，内部 SVG 使用 `1em` 跟随尺寸；`rotate`、`spin` 作用于整个容器。没有显式 `size` 时沿用 `Icon` 的尺寸继承规则。Symbol 应保留生成产物中的 `viewBox`，避免图形裁剪或缩放异常。

#### 在业务层封装简写

如果需要按 ID 传参，可以封装一个业务组件 `ProjectIcon.tsx`，无需修改组件库或为每个图标生成单独的 React 文件：

```tsx
import { Icon, type IconProps } from "@cedar-design/ui-react/icon";
import "@cedar-design/ui-react/icon/style";

export interface ProjectIconProps extends Omit<IconProps, "children"> {
  symbol: string;
}

export function ProjectIcon({ symbol, ...props }: ProjectIconProps) {
  return (
    <Icon {...props}>
      <svg width="1em" height="1em" aria-hidden="true">
        <use href={`#${symbol}`} />
      </svg>
    </Icon>
  );
}
```

业务调用：

```tsx
import { ProjectIcon } from "./ProjectIcon";

export function AppHeaderIcon() {
  return <ProjectIcon symbol="project-home" size={24} color="#1677ff" />;
}
```

这里的 `symbol` 属于业务组件 `ProjectIcon`，传值不包含 `#`；`size`、`color`、`rotate`、`spin` 等其余属性直接转发给 `Icon`。`transition` 目前只控制 `Icon` 的 `name` 切换，不会为 `children` 内的 Symbol 引用切换提供动画。

#### Web Component：加载与类型配置

也可以加载自定义项目提供的 **Web Component JS**，然后在 `children` 中使用其注册的元素。以下假设生成产物使用 `iconpark-icon` 标签和 `name` 属性，实际名称、属性及可配置主题以项目生成的使用说明为准：

```html
<!-- 放在业务应用的 HTML 入口；这是 Web Component 版本的 JS -->
<script src="/icons/project-web-component.js" defer></script>
```

在 TypeScript 项目中，为自定义标签补充 JSX 类型声明（例如 `custom-elements.d.ts`）：

```ts
import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "iconpark-icon": DetailedHTMLProps<
        HTMLAttributes<HTMLElement> & { name?: string; size?: number | string },
        HTMLElement
      >;
    }
  }
}
```

随后可在 `Icon` 中直接渲染自定义元素：

```tsx
import { Icon } from "@cedar-design/ui-react/icon";

export function WebComponentIcon() {
  return (
    <Icon size={24} color="#1677ff">
      <iconpark-icon name="project-home" size="1em" />
    </Icon>
  );
}
```

外层 `Icon` 不会自动把主题、线宽等属性传给 `children` 中的元素；请按生成产物支持的 API 直接设置。若元素使用 Shadow DOM，外部 `.c-icon svg` 样式不能直接设置内部 SVG；尺寸和颜色应通过该元素支持的属性、继承样式或 CSS 变量设置。

#### 尺寸、颜色与多色图标

| 配置 | 实际效果与限制 |
| --- | --- |
| `size` | Symbol 示例通过 `1em` 继承容器尺寸；Web Component 需要确认自身尺寸 API |
| `color` | 只有图形使用 `currentColor` 或支持相应继承机制时才生效 |
| 固定 `fill` / `stroke` | 图形内部写死的颜色不会被外层 `color` 自动覆盖 |
| 多色图标 | 保留原有颜色，不建议对所有路径统一强制覆盖 `fill` 或 `stroke` |
| 主题与线宽 | 取决于生成产物能力，不能把公共 React 图标包的属性直接套用到项目 JS |

#### 按需加载与体积

组件的按需引入与图标资源的加载是两件事。使用 `children` 不会让 `Icon` 自动依赖整个图标包，现有按需导入方式仍然适用；构建工具也不会根据 `use` 的字符串 ID 自动加载或裁剪静态脚本中的图标资源。

对于一次性注入集合的 Symbol JS，加载单位是整个文件。例如项目文件包含 200 个图标，即使页面只引用 3 个，也会下载并注入该文件中的 200 个图标。`href="#project-home"` 只选择要显示的图形，不会触发单个图标的网络请求。

| 目标 | 做法 |
| --- | --- |
| 集合较小、多个页面频繁复用 | 应用入口加载一次，按文件版本复用浏览器缓存 |
| 集合较大、模块之间差异明显 | 在资源侧拆分公共集合和业务集合，在对应路由或模块需要时加载 |
| 希望先渲染页面，再加载图标 | 业务维护加载完成、失败和占位状态，资源可用后显示图标 |
| 必须逐个图标参与打包裁剪 | 使用独立 SVG 模块或 React 组件，并验证组件包导出和构建工具的裁剪结果 |

远程 JS 不会进入组件库 npm 包，但仍计入应用实际下载体积。新增或删除图标后需要更新项目产物并处理缓存版本；不要只依据组件库的构建体积判断页面成本。

#### 加载时机、SSR 与可访问性

- 静态脚本应在需要使用图标时可用；动态加载应等待脚本成功执行。Web Component 还可通过 `customElements.whenDefined('iconpark-icon')` 等待元素注册，该方法不负责下载脚本，也不表示资源加载失败会自动结束等待。
- 一个应用统一加载相同资源一次，避免组件每次挂载都创建脚本。多个集合中的 Symbol ID 应保持唯一，避免同名图形互相覆盖或引用错误。
- SSR 环境中，不要在服务端执行依赖 `window`、`document`、`customElements` 的项目脚本。通过 HTML 脚本或客户端副作用加载；需要条件渲染时，让服务端和客户端首次水合渲染的占位内容一致。图形资源尚未注入时不会显示，严格要求首屏图标的场景需另行准备服务端内联 Symbol 或独立 SVG。
- 装饰性 SVG 使用 `aria-hidden="true"`。独立传递信息的 SVG 应设置 `role="img"` 和可访问名称；只有图标的按钮应给 `Button` 设置 `aria-label`，不能仅靠图标表达操作。

#### 常见问题

| 问题 | 检查项 |
| --- | --- |
| 图标空白 | 脚本是否成功执行、是否选对 JS 类型、完整 ID 是否存在、容器尺寸是否为零 |
| JSX 类型报错 `Property 'iconpark-icon' does not exist` | 是否在 TypeScript 类型声明中扩展了 `JSX.IntrinsicElements` |
| 图标颜色不变 | 图形是否使用固定颜色，或 Web Component 是否提供了颜色设置接口 |
| 尺寸不跟随 `Icon` | 内部 SVG / 自定义元素是否使用 `1em`，是否存在固定像素尺寸 |
| 更新项目后仍显示旧图标 | 页面是否加载了新版本 JS，浏览器或 CDN 缓存是否已更新 |
| 本地正常，部署后空白 | 检查静态资源基础路径、网络请求、CSP 的 `script-src` 及脚本执行错误 |
| 多项目图标显示错误 | 检查 Symbol ID 冲突和重复加载，使用资源产物实际提供的唯一 ID |

参考：[React 自定义 HTML 元素](https://zh-hans.react.dev/reference/react-dom/components#custom-html-elements)、[SVG use 元素](https://developer.mozilla.org/zh-CN/docs/Web/SVG/%52eference/Element/use)。

## 交互与控制

### 点击事件

作为操作入口时，建议使用带可访问名称的 `Button` 承载图标点击交互。

<demo src="./__demos__/IconClick.zh-CN.tsx"></demo>

### 动态名称

`name` 使用短横线名称（例如 `arrow-left`），仅查找当前 `IconProvider` 已注册的图标。传入 `children` 时优先显示子内容。

<demo src="./__demos__/IconDemo.zh-CN.tsx"></demo>

## 生命周期与边界

### 名称切换与生命周期

此示例使用 React 19.2 `Activity`。停用后切换名称，激活时直接显示最新图标而不重放旧动画；时长变更为 `0` 时立即显示最新名称。

<demo src="./__demos__/IconLifecycle.zh-CN.tsx"></demo>
