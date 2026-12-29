导入 `@cedar-design/ui-react/style` 后，可使用 Material 式三层光源海拔阴影工具类 `c-elevation--0` 至 `c-elevation--24`（共 25 个等级）表达容器与浮层的立体高度（移动端 Maple 对应 `mp-elevation--0` … `mp-elevation--24`）。

## 推荐海拔档位与表面配合

海拔阴影通过本影（umbra）、半影（penumbra）与环境影（ambient）三组透明度变量叠加而成。在暗色主题下，请同时配合递进的语义表面色（如 `c-surface-default` → `c-surface-raised` → `c-surface-elevated` → `c-surface-overlay`）以获得清晰的边界层次：

| 海拔等级 | 类名 | 典型应用场景 |
| --- | --- | --- |
| `0` | `c-elevation--0` | 平铺画布、带描边（`outline`）卡片或显式清除已有阴影 |
| `1 – 2` | `c-elevation--1`、`c-elevation--2` | 可悬停卡片、`Paper(elevation)` 默认抬升表面、紧凑工具条 |
| `4 – 6` | `c-elevation--4`、`c-elevation--6` | 吸顶导航栏、浮动操作条、拖拽中的列表行或看板卡片 |
| `8 – 12` | `c-elevation--8`、`c-elevation--12` | 下拉菜单、Popover 气泡面板、时间日期选择浮层 |
| `16 – 24` | `c-elevation--16` … `c-elevation--24` | Drawer 抽屉、Dialog 模态对话框与最高优先级全局通知浮层 |

::: tip 视觉投影与 DOM 堆叠层级（z-index）分离
`c-elevation--*` 仅设置 `box-shadow` 视觉投影，不改变 `position` 或 `z-index`。元素的真实遮挡关系仍由布局顺序与 `--c-sys-layer-*` / `Context.zIndex` 决定。此外，`Paper`、`Button`、`Alert` 等组件也直接提供 `elevation` 属性，可传入布尔值或 `0–24` 数值按组件前缀自动输出对应海拔类。
:::
