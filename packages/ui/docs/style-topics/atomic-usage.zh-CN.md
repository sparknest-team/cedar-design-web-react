本页按高频界面场景整理带 `c-` 前缀的日常原子类组合写法。其中布局、像素间距、尺寸、圆角与文本截断类由 `@cedar-design/preset-unocss-react` 或 `@cedar-design/preset-tailwindcss-react` 在构建期按需生成（安装配置见 [原子化配置](doc:guide/style/atomic-css)）；语义颜色与海拔阴影也可直接使用 UI 包内置工具类（见 [工具类总览](doc:guide/style/utilities)）。

## 1. Flex 与 Grid 常见布局

| 布局场景 | 推荐类名组合 |
| --- | --- |
| 卡片头部左右两端对齐 | `c-flex c-items-center c-justify-between c-gap-12` |
| 纵向表单或面板堆叠 | `c-flex c-flex-col c-gap-16` |
| 自适应换行标签组 | `c-flex c-flex-wrap c-items-center c-gap-8` |
| 居中空状态容器 | `c-flex c-flex-col c-items-center c-justify-center c-p-32` |
| 双栏 / 四栏响应式卡片网格 | `c-grid c-grid-cols-1 sm:c-grid-cols-2 lg:c-grid-cols-4 c-gap-16` |

## 2. 内外间距与尺寸（`1 = 1px` 像素直觉刻度）

Preset 将 `0` 至 `200` 的数值直接映射为像素（`1 = 1px`），与设计稿标注严格一一对应：

| 属性类别 | 方向修饰约定 | 常用类名示例 |
| --- | --- | --- |
| 内边距（Padding） | `p`（四边）、`px` / `py`（水平 / 垂直）、`pt / pr / pb / pl` | `c-p-16`（`16px`）、`c-px-12 c-py-8` |
| 外边距（Margin） | `m`、`mx` / `my`、`mt / mr / mb / ml` | `c-m-0`、`c-mt-16`、`c-mx-auto` |
| 间距（Gap） | `gap`、`gap-x`、`gap-y` | `c-gap-8`、`c-gap-x-16 c-gap-y-12` |
| 宽高与弹性收缩 | `w`、`h`、`min-w`、`max-w`、`flex-1`、`shrink-0` | `c-w-full`、`c-h-32`、`c-min-w-0 c-flex-1`、`c-shrink-0` |

## 3. 文本单行省略与窄容器防撑破

在弹性布局行（`c-flex`）中让左侧长标题显示省略号、右侧状态标签保持完整宽度时，**可收缩弹性子项必须同时加上 `c-min-w-0`**（覆盖 Flex 子项默认的 `min-width: auto`）：

```tsx
export function CompactTaskRow() {
  return (
    <div className="c-flex c-items-center c-justify-between c-gap-12 c-rounded-md c-bg-surface-muted c-px-12 c-py-8">
      <span className="c-min-w-0 c-flex-1 c-truncate c-text-md c-content-primary">
        华东核心网关集群 TLS 证书轮换与边缘节点健康巡检任务
      </span>
      <span className="c-shrink-0 c-text-xs c-content-secondary">进行中</span>
    </div>
  );
}
```

| 文本溢出需求 | 类名写法 |
| --- | --- |
| 单行超出省略号 | `c-truncate`（等价于 `overflow: hidden; text-overflow: ellipsis; white-space: nowrap`） |
| 多行截断（如最多 2 行） | `c-line-clamp-2`（或使用 Cedar `<Ellipsis lineClamp={2}>` 组件自动附带 Tooltip） |
| 长 URL / Token 强制换行 | `c-break-all` 或 `c-break-words` |

## 4. 描边、原型圆角与交互状态

| 场景 | 类名组合 |
| --- | --- |
| 标准语义卡片容器 | `c-rounded-card c-border c-border-solid c-border-border c-bg-surface c-p-16` |
| 浮层或自定义下拉容器 | `c-rounded-popup c-border c-border-solid c-border-subtle c-surface-overlay c-elevation--8` |
| 悬停与键盘聚焦反馈 | `c-cursor-pointer hover:c-bg-surface-muted focus-visible:c-outline-2` |
| 响应式显隐切换 | `c-hidden md:c-flex`（在 `<992px` 隐藏，`>=992px` 显示为弹性容器） |
