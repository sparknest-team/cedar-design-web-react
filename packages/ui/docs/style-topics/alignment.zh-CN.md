## 核心原则：三级边距职责与统一刻度

Cedar（桌面端）与 Maple（移动端）共享同一套跨端容器内边距刻度、三级边距职责与容器显式 `flush` 贴边契约，禁止在流式布局层与表面容器层同时叠加水平内边距：

| 层级 | 代表组件 | 默认水平内边距（`md`） | 职责说明 |
| --- | --- | --- | --- |
| 表面容器层 | `Card`、`Section(outline / tonal)`、`List`、`Collapse`、Maple `Cell` | `16px`（`--c-sys-space-6`） | 提供独立背景、描边或整行交互热区，遵循五档刻度：`xs: 8px`、`sm: 12px`、`md: 16px`、`lg: 20px`、`xl: 24px` |
| 纯流式布局层 | `Form`、`Section(plain / heading-line)`、`PageHeader` | `0px` | 无卡片描边或底色，左右 `padding-inline: 0`，对称贴合父容器内容边界 |
| 字段内控件层 | `readPretty`、`editMode="click / dblclick / popup"`、无边框输入控件 | 文本起点 `0px` | 只读与原位延迟编辑态的文本左边缘与标签基准线一致；悬停胶囊在组件自身锚点内向外扩展 |

## 场景一：独立表面容器统一 `16px` 基准线

当 `Card`、`Section(variant="outline" | "tonal")`、`List`、`Collapse` 在页面中纵向并列摆放时，默认 `md` 档位的标题、列表项正文与折叠面板箭头起点统一对齐在 `16px`（`--c-sys-space-6` / `--mp-sys-space-6`），消除历史 `12px`、`13px`、`16px`、`20px` 混用带来的错位。

## 场景二：无边框分区 `Section(plain)` 左右严格对称

`Section(variant="plain" | "heading-line")` 属于纯流式分组容器而非卡片表面，头部与正文区两侧均为 `0px` 水平内边距，由外层页面栅格或 `Card` 统一控制留白，确保标题右侧 `extra` 操作按钮与下方表单控件右边缘严丝合缝。

## 场景三：原位延迟编辑与表单 Cell 模式对齐

- **桌面端 Cedar `editMode="click" | "dblclick"`**：在详情与编辑混排的表单中，`.c-field-presentation__reference` 在保持外层浮层锚点 `.c-field-presentation__reference-group` 几何宽度不变的前提下，通过 `margin-inline: -8px; padding: 0 8px` 将悬停灰色胶囊向文字外侧扩展，使值文本与 `readPretty` 只读行锁定在 `0px` 基准线，激活编辑态零跳动。
- **移动端 Maple 表单 Cell 模式**：`Form`（`layout="horizontal"` + `itemDivider`）不内置左右外边距，配合外层 `16px` 页面容器或 `Card` 与 `Cell` 共享 `16px` 基准线；`editMode="popup"` 的触发区水平内边距设为 `0`，对齐 `Input(variant="standard")` 与 `readPretty`。

## 场景四：容器内嵌无边框 `List` 的显式 `flush` 方案

当自带 `16px` 内边距的无边框 `List(bordered={false})`、通栏 `Table`（或移动端 `Cell`）放进外层带内边距的容器时，**不能简单将子项设为 `padding-inline: 0`**（会导致整行悬停底色、通栏分割线与水波纹被父容器 `16px` `padding` 截断），也**不采用跨组件 CSS 负外边距抵消**（避免中间自定义包裹层破坏选择器层级并造成私有 DOM 耦合）。

全库所有带正文内边距的容器统一提供 **`flush`** 属性，清零容器正文区（Body）内边距并保留标题栏与页脚原有的 `16px` 内边距；内部 `List` 保持自身 `16px` 内边距不变，实现通栏悬停/分割线与 `16px` 文字基准线对齐：

| 容器组件 | `flush` 行为与父子覆盖规则 |
| --- | --- |
| `Card` | 清零正文区内边距及无页头/无页脚时的首尾空隙，保留标题与页脚内边距 |
| `Section` | 清零正文区内边距，保留标题区内边距（`plain` / `heading-line` 本身为 `0`，开启后保持 `0`） |
| `Collapse` / `Collapse.Item` | 清零展开内容区内边距；`Collapse.Item` 默认继承父级 `flush`，支持 `flush={true \| false}` 单独覆盖 |
| `Tabs` / `TabPane` / `TabItem` | 清零面板内容区默认内边距；`TabPane` / `TabItem` 默认继承父级 `flush`，支持 `flush={true \| false}` 单独覆盖 |
| `Drawer` | 清零抽屉正文区内边距，保留页头与页脚 `16px` 内边距（支持组件属性与 `Drawer.open({ flush: true })`） |
| `Dialog` | 常规模式（非 `simple`）下清零正文内容区内边距，保留标题栏与底部按钮栏内边距 |

```tsx
{/* 1. Card 内嵌无边框 List */}
<Card title="节点巡检清单" topDivider flush>
  <List bordered={false} split>
    <List.Item>核心网关节点 us-east-1</List.Item>
    <List.Item>边缘缓存集群 ap-tokyo-2</List.Item>
  </List>
</Card>

{/* 2. Collapse 全局开启 flush，单个说明面板通过 flush={false} 保留内边距 */}
<Collapse defaultValue={["clusters", "policy"]} flush>
  <Collapse.Item name="clusters" title="运行集群列表（贴边列表）">
    <List bordered={false} split>
      <List.Item>华东生产集群 prod-sh-01</List.Item>
      <List.Item>华北灾备集群 dr-bj-02</List.Item>
    </List>
  </Collapse.Item>
  <Collapse.Item name="policy" title="维护窗口说明（常规正文）" flush={false}>
    每周四凌晨 02:00–04:00 执行滚动内核补丁升级。
  </Collapse.Item>
</Collapse>

{/* 3. Drawer + Tabs 组合 */}
<Drawer open={open} onOpenChange={setOpen} title="实例详情" topDivider flush>
  <Tabs defaultValue="events">
    <Tabs.TabPane name="events" title="事件流水" flush>
      <List bordered={false} split>
        <List.Item>00:12 自动扩容完成</List.Item>
        <List.Item>00:08 健康检查通过</List.Item>
      </List>
    </Tabs.TabPane>
    <Tabs.TabPane name="notes" title="备注说明">
      <div style={{ padding: "0 16px" }}>独立页签可保留默认上下留白。</div>
    </Tabs.TabPane>
  </Tabs>
</Drawer>
```

## 后续组件改动必检清单

1. 带描边或底色的表面容器必须遵循 `xs(8px) / sm(12px) / md(16px) / lg(20px) / xl(24px)` 水平内边距刻度。
2. 带正文内边距的容器必须提供 `flush?: boolean` 清零正文内边距（复合面板如 `Collapse` / `Tabs` 须支持父级统一开启与子项布尔覆盖）；严禁编写跨组件负外边距选择器抵消父容器 `padding`。
3. 无边框流式包装组件不得添加单侧或隐式水平内边距。
4. 表单原位编辑胶囊必须在外层锚点容器内使用负 `margin-inline` + 等量 `padding-inline` 向外扩展热区，严禁推移 `0px` 文字基准线或破坏浮层锚点定位。
