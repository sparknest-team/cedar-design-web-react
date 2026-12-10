# React 源码覆盖盘点

盘点日期：2026-12-09。

以 Vue 当前工作区 `cedar-vue.ts` 的公开入口为基准。96 个组件注册组加上公开语言工具，共 **97 个入口组**。本轮覆盖其中 96 组。地图暂缓验收。每组均已找到 React 源码入口、根入口引用和显式 package exports 子路径。ButtonGroup、InputPassword 等子组件归入所属入口组，不额外计数。

本表记录源码、测试及文档示例的现存证据。完整行为验收、真实浏览器和边界场景的状态逐项维护在[重写进度](REWRITE-PROGRESS.md)。

## 当前验证

- 2026-12-09 Tabs 修复后整库复验通过，共 326 个测试文件、3,090 项。React 18 和 19 全量独立消费及生产双语参考文件已核对。[验证记录](VALIDATION.md#december-9-recheck-after-the-tabs-fieldset-fix)

- 2026-12-09 整库质量检查通过，共 325 个测试文件、3,075 项。React 18 和 19 的独立安装包及生产文档文件已复验。[验证记录](VALIDATION.md#december-9-workspace-and-package-recheck)

- 2026-12-08 InputNumber 在解析、格式化后复核当前编辑。回调同步换值、锁定或卸载字段时取消旧编辑。另复验了已有的直接清空保护。 InputNumber 与 Form 专项 186 项通过。

- 2026-12-08 Textarea 直输时，自定义截断同步换值、锁定或卸载文本域会取消旧编辑。独立包也复验了已有的直接清空保护。 Textarea、Input、Form 和 Mention 专项 506 项通过。

- 2026-12-08 Input 直输中的自定义截断若同步换值、锁定或卸载字段，取消旧编辑。独立包同时复验了已有的直接清空保护。 输入、按钮、表单和关联选择器专项 615 项通过。

- 2026-12-08 整库 325 个文件、3,037 项测试通过。React 18.3.1、19.2.0 独立安装、双语示例编译和生产参考文件比对见[验证记录](VALIDATION.md)。

- 2026-12-08 Select 直输的标准输入与自定义触发器均保留原生 `aria-activedescendant` 覆盖。JavaScript 的 `null` 清除属性，`undefined` 恢复内部活动项，列表关联保留。Select 专项 98 项通过。

- 2026-12-08 Select 直输的 `emptyValue` 同步替换选值、锁定或卸载字段时，取消当前清空及其通知。Select 专项 96 项通过。

- 2026-12-08 DateRange 页脚默认显示时分秒，`timePickerProps.format` 可显式切换精度。日期与时间 389 项以及 React 18.3.1、19.2.0 的 ESM、CommonJS 安装包复验通过。

- 2026-12-08 单日期字段应用 `Date.setPropsDefaults()` 的日历配置，显式 props 优先，独立 `DatePicker` 自行管理默认值。日期与时间共 35 个测试文件、388 项通过。

- 2026-12-08 Mention 直输遵循原生 `fieldset` 禁用，关闭候选、取消尚未完成的请求并保留文字。覆盖单行、原子文本域、重新启用和首个 `legend` 例外。Mention、Input 与 Textarea 共 29 个文件、387 项回归通过。

- 2026-12-08 Cascader 和 TreeSelect 的直输菜单遵循原生 `fieldset` 禁用。阻止旧节点提交和禁用后发起 Cascader 子节点请求；已发出的请求返回时菜单保持关闭。相关 18 个文件、181 项回归通过。

- 2026-12-08 AutoComplete 的直输候选遵循原生 `fieldset` 禁用。旧候选不能提交，重新启用后可用方向键打开，首个 `legend` 仍可操作。AutoComplete 与 Select 共 145 项回归通过。

- 2026-12-08 直输 Select 在原生 `fieldset` 禁用时关闭外置菜单，并在状态更新前阻止旧选项提交。普通输入、自定义触发、首个 `legend` 和重新启用通过，Select 专项 93 项通过。

- 2026-12-08 Date 和 DateRange 的字段声明使用公开弹窗选项类型。打开状态、生命周期回调和参考节点由字段控制，现有 JavaScript 调用仍会过滤不适用的嵌套选项。日期字段专项 43 项通过。

- 2026-12-08 Input、Textarea 和 InputNumber 在 `emptyValue` 回调同步替换值或锁定字段后取消旧清空操作。六项新增回归覆盖直输和弹窗入口，输入与表单专项共 32 个文件、406 项通过。

- 2026-12-08 Scheduler 方向键按屏幕位置在当前网格的日程和可用时段之间移动。关闭编辑器恢复打开它的日程，删除该日程后把焦点还给附近的可用时段。中英文生产页实测通过，19 个 Scheduler 测试文件、171 项通过。

- 2026-12-08 Scheduler 接入中英文保存状态。组合测试验证拖动重复日程跨资源组时保留本次实例的身份，只改本次的资源分配，撤销恢复原分配。19 个 Scheduler 测试文件、169 项通过。中英文构建页实测移动单次日程和恢复例外。

- 2026-12-08 日期直输清空在空值函数同步换值、锁定端点或卸载字段时取消旧操作。整库 322 个文件、2,959 项通过。公开 ESM 和 CommonJS 子入口及 React 18.3.1、19.2.0 独立消费通过。地图暂缓。

- 2026-12-08 Slider 遵循原生 fieldset 禁用并结束进行中的拖动，首个 legend 内仍可操作。公开 ESM、CommonJS 子入口与 React 18.3.1、19.2.0 独立安装消费通过。整库 322 个文件、2,945 项通过。

- 2026-12-08 Time 和 TimeRange 直输遵循原生 fieldset 禁用、丢弃未提交的时间草稿，保留首个 legend 例外。公开 ESM、CommonJS 子入口和 React 18.3.1、19.2.0 独立安装消费通过。整库 322 个文件、2,943 项通过。

- 2026-12-08 直输 Date 和 DateRange 遵循原生 fieldset 禁用，关闭日历并丢弃日历或文本草稿。首个 legend 例外、公开 ESM 与 CommonJS 子入口及 React 18.3.1、19.2.0 独立消费通过。整库 322 个文件、2,940 项通过。

- 2026-12-08 Tree 在浏览器拒绝拖拽文本写入时仍能完成树内拖拽，`allowDrop` 同步替换源或目标时取消释放。Tree 和 TreeSelect 的 123 项测试、公开 ESM 与 CommonJS 子入口，以及 React 18.3.1、19.2.0 独立消费通过。整库 322 个文件、2,937 项通过。

- 2026-12-08 Date 图标触发器被禁用后，日期摘要保持可读，弹层关闭并丢弃草稿。公开 ESM、CommonJS 子入口和 React 18.3.1、19.2.0 独立消费通过。整库 322 个文件、2,934 项通过。

- 2026-12-08 共享延迟编辑层遵循引用控件所在的原生 fieldset。禁用时不能由实例方法打开，已打开的弹层丢弃草稿，并取消等待中的提交。Input 三项回归、公开 ESM 与 CommonJS 子入口、整库 322 个文件的 2,933 项测试，以及 React 18.3.1、19.2.0 独立安装消费通过。

- 2026-12-08 Button 在点击捕获回调中同步再次触发时只执行一次激活和表单提交，InputPassword 的显示按钮遵循原生 fieldset 禁用及首个 legend 例外。Button、Input 和 Form 专项 30 个文件、400 项通过，整库 322 个文件、2,930 项通过。公开 ESM、CommonJS 子入口和 React 18.3.1、19.2.0 独立安装消费通过。

- 2026-12-08 DatePicker 和 DateRangePicker 接入 timePickerProps.defaultValue。空面板在首次选值前不提交，范围两端可分别指定初始时刻，已有选值优先。中英文生产页面验证确认和可复制源码。整库 322 个文件、2,928 项及 React 18.3.1、19.2.0 独立安装消费通过。

- 2026-12-08 Date 与 DateRange 的内嵌时间列遵循 timePickerProps.format，范围标题与视图切换按钮使用同一格式。两条回归验证秒列开关、12 小时制和秒精度的模型提交。中英文生产页面和源码复制通过，整库 322 个文件、2,924 项及 React 18.3.1、19.2.0 独立安装消费通过。

- 2026-12-08 Tree 双语拖拽示例补齐跨分支移动、前后插入和复选框状态。Tree、TreeSelect 和 Checkbox 共 18 个测试文件、186 项通过。Chromium 验证中英文生产页面和复制出的完整 TSX，React 18.3.1、19.2.0 独立安装消费通过。

- 2026-12-08 修复系统时区与组件指定时区的夏令时切换不同步时产生的一小时偏差。日期时间专项 35 个文件、368 项通过，包含 Date 的显示、手输确认、回调时间戳和 Date、时区偏移格式与日历时间约束。整库 322 个文件、2,920 项与 React 18.3.1、19.2.0 独立安装消费通过。

- 2026-12-08 Date 和时间戳在本地及显式时区的重复小时内保留原偏移。显式时区解析缓存改存时间戳，防止系统时区改变后读到错误的实际时刻。日期时间专项 35 个文件、367 项通过，整库 322 个文件、2,919 项和 React 18.3.1、19.2.0 独立安装消费通过。

- 2026-12-08 日期时间选项修复后，验证省略 timeZone 时的整小时和半小时夏令时切换。日期范围快捷时间同索引替换的滚动回归通过。 日期时间专项 364 项及 ESM 快捷选项通过。 整库 322 个文件、2,916 项和 React 18.3.1、19.2.0 安装消费通过。
- 2026-12-08 Cascader 自定义请求参数变化后，Node 26.13.1 专项 11 个文件、103 项通过，双标签页并行验证旧回调、缓存失效和最新子项。 整库 321 个文件、2,907 项和 React 18.3.1、19.2.0 安装消费通过。
- 2026-12-08 Cascader 同键替换后的子项加载修复后，专项 11 个文件、102 项、整库 321 个文件和 2,906 项通过。中英文双标签页交互与网页复制检查、React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Tree 实例方法与批量展开修复后，Tree 和 TreeSelect 专项 14 个文件、118 项通过，整库 321 个文件、2,905 项通过。React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Carousel 暂停与恢复修复后，整库 321 个文件、2,903 项测试通过。React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 复核 97 个 Vue 注册目录及 1,072 个 React 导出条件目标。通过 React 18.3.1、19.2.0 的 ESM 和 CommonJS 实测 TableCore、Button 和 Input。
- 2026-12-08 Trigger、Tooltip 和 Popover 的锚点切换修复后，整库 321 个文件、2,902 项测试通过。React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Menu 实例状态修复后，整库 321 个文件、2,899 项测试通过。React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 TableColumnManager 实例方法修复后，专项 10 个文件、31 项测试通过，整库 321 个文件、2,897 项通过。React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 PeopleSelect 联系操作修复后，整库 321 个文件、2,896 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Scheduler 保存重试修复后，整库 321 个文件、2,893 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Scheduler 资源重试修复后，整库 321 个文件、2,891 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Tree 与 TreeSelect 节点加载重试修复后，整库 321 个文件、2,886 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Upload 传输回调修复后，整库 321 个文件、2,884 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Watermark 图片回退修复后，整库 321 个文件、2,882 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 TableColumnManager 异步错误恢复修复后，整库 321 个文件、2,880 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 异步候选错误恢复修复后，整库 321 个文件、2,878 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 InputTag 动态最短长度修复后，整库 321 个文件、2,872 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Mention 重开查询修复后，整库 321 个文件、2,871 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 AutoComplete 重开查询修复后，整库 321 个文件、2,868 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 颜色选择弹层跨根表单反馈修复后，整库 321 个文件、2,865 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 TreeSelect 跨根搜索提示修复后，整库 321 个测试文件、2,864 项测试通过。React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Cascader 跨根表单反馈修复后，整库 321 个文件、2,863 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Transfer 与 Mention 跨根反馈复验后，整库 321 个测试文件、2,861 项测试通过。React 18.3.1 与 19.2.0 独立消费分别编译 1,916 和 1,938 份预览示例，以及各 26 份额外 Markdown 示例。
- 2026-12-07 整合复验通过 `pnpm test packages/ui/src/`，共 318 个测试文件、2,772 项组件测试。类型、库与文档构建、React 18.3.1 和 19.2.0 独立安装包消费通过。生产文档生成 194 个中英文直达入口。
- 2026-12-08 整库复验通过 321 个测试文件、2,846 项测试。随后 InputTag 焦点调整补做了专项复验，相关 20 个文件、163 项测试通过，Oxlint 和类型检查通过。最新库与文档构建、React 18 和 React 19 独立安装包消费通过。
- 2026-12-08 图片组受控索引修复后，Oxlint、包边界、样式来源和类型检查通过，整库 321 个测试文件、2,850 项测试通过。库与文档构建、React 18 和 React 19 独立安装包消费通过。
- 2026-12-08 VerificationCode、Upload 与 Rate 跨根表单反馈修复后，整库 321 个测试文件、2,853 项测试通过。包边界、样式来源、类型、库与文档构建及 React 18、19 独立安装包消费通过。
- 最新安装包消费覆盖 1,944 份预览示例与 26 份额外 Markdown 示例，118 个 JavaScript 入口的 ESM / CommonJS 导出一致。
- 构建和包消费门禁检查运行时入口、根/子路径别名、声明、CSS、独立示例及消费者构建。
- Chromium 实测 102 个组件页各自的中英文版本，1912 处组件示例复制与 TSX 逐字一致。布局与反馈页另核对 272 处，并验证中英文手动复制回退。
- 2026-12-08 双标签页复核最新生产目录，每种语言覆盖 98 个组件页面、966 处复制示例，与页面代码及对应语言的 TSX 一致。 Cedar 地图暂缓。
- 声明符号复核覆盖根入口和 96 个范围内的注册入口。Vue 专用默认入口和指令 `vLoading`、`vTooltip` 按各框架的公开入口记录；同名业务导出齐备。
- 2026-12-09 React 18.3.1 独立消费检查通过，覆盖 966 个打包导出目标、2,040 份预览示例与 116 份 Markdown 示例。另有 28 份预览使用 React 19.2 Activity，由 React 19 门禁检查。
- 本表由 React 构建清单、源码、package exports、测试文件和语言文档逐项交叉盘点；Vue 仅作为本次对照快照，不参与 React 构建或 CI。
- 2026-12-09 对照当前 Vue 注册表核对 97 组的 React 根入口、显式按需导出和盘点表中的源码及测试链接。当前验收范围内的 96 组中，94 组提供独立 CSS 入口，Locale 和 ThemeProvider 提供各自的公开 JS 入口。暂缓的地图有源码、测试及本地示例，生产文档参考入口暂未启用。

## 入口组明细

| 入口组 | 源码入口 | 测试文件 | 文档 中/英 | 示例 中/英 | 消费别名断言 |
| --- | --- | --- | --- | --- | --- |
| `affix` | [已接入](../packages/ui/src/affix/index.ts) | [1](../packages/ui/src/affix/__tests__/affix.test.tsx) | 有/有 | 4/4 | 有 |
| `alert` | [已接入](../packages/ui/src/alert/index.ts) | [1](../packages/ui/src/alert/__tests__/alert.test.tsx) | 有/有 | 7/7 | 有 |
| `anchor` | [已接入](../packages/ui/src/anchor/index.ts) | [2](../packages/ui/src/anchor/__tests__/anchor.test.tsx) | 有/有 | 7/7 | 有 |
| `auto-complete` | [已接入](../packages/ui/src/auto-complete/index.ts) | [7](../packages/ui/src/auto-complete/__tests__/composition-and-position.test.tsx) | 有/有 | 14/14 | 有 |
| `avatar` | [已接入](../packages/ui/src/avatar/index.ts) | [2](../packages/ui/src/avatar/__tests__/avatar.test.tsx) | 有/有 | 12/12 | 有 |
| `back-top` | [已接入](../packages/ui/src/back-top/index.ts) | [1](../packages/ui/src/back-top/__tests__/back-top.test.tsx) | 有/有 | 6/6 | 有 |
| `badge` | [已接入](../packages/ui/src/badge/index.ts) | [1](../packages/ui/src/badge/__tests__/badge.test.tsx) | 有/有 | 9/9 | 有 |
| `breadcrumb` | [已接入](../packages/ui/src/breadcrumb/index.ts) | [1](../packages/ui/src/breadcrumb/__tests__/breadcrumb.test.tsx) | 有/有 | 7/7 | 有 |
| `button` | [已接入](../packages/ui/src/button/index.ts) | [1](../packages/ui/src/button/__tests__/button.test.tsx) | 有/有 | 15/15 | 有 |
| `calendar` | [已接入](../packages/ui/src/calendar/index.ts) | [3](../packages/ui/src/calendar/__tests__/calendar.test.tsx) | 有/有 | 7/7 | 有 |
| `card` | [已接入](../packages/ui/src/card/index.ts) | [2](../packages/ui/src/card/__tests__/card.test.tsx) | 有/有 | 13/13 | 有 |
| `carousel` | [已接入](../packages/ui/src/carousel/index.ts) | [5](../packages/ui/src/carousel/__tests__/carousel.test.tsx) | 有/有 | 21/21 | 有 |
| `cascader` | [已接入](../packages/ui/src/cascader/index.ts) | [11](../packages/ui/src/cascader/__tests__/appearance.test.tsx) | 有/有 | 13/13 | 有 |
| `checkbox` | [已接入](../packages/ui/src/checkbox/index.ts) | [4](../packages/ui/src/checkbox/__tests__/checkbox.test.tsx) | 有/有 | 11/11 | 有 |
| `col` | [已接入](../packages/ui/src/col/index.ts) | [1](../packages/ui/src/row/__tests__/row-col.test.tsx) | 有/有 | 4/4 | 有 |
| `collapse` | [已接入](../packages/ui/src/collapse/index.ts) | [1](../packages/ui/src/collapse/__tests__/collapse.test.tsx) | 有/有 | 13/13 | 有 |
| `color` | [已接入](../packages/ui/src/color/index.ts) | [1](../packages/ui/src/color/__tests__/color.test.tsx) | 有/有 | 3/3 | 有 |
| `color-picker` | [已接入](../packages/ui/src/color-picker/index.ts) | [4](../packages/ui/src/color-picker/__tests__/color-control.test.tsx) | 有/有 | 4/4 | 有 |
| `config-provider` | [已接入](../packages/ui/src/config-provider/index.ts) | [1](../packages/ui/src/config-provider/__tests__/provider.test.tsx) | 有/有 | 2/2 | 有 |
| `count-to` | [已接入](../packages/ui/src/count-to/index.ts) | [1](../packages/ui/src/count-to/__tests__/count-to.test.tsx) | 有/有 | 7/7 | 有 |
| `countdown` | [已接入](../packages/ui/src/countdown/index.ts) | [1](../packages/ui/src/countdown/__tests__/countdown.test.tsx) | 有/有 | 4/4 | 有 |
| `date` | [已接入](../packages/ui/src/date/index.ts) | [17](../packages/ui/src/date/__tests__/date-contract.test.tsx) | 有/有 | 21/21 | 有 |
| `date-range` | [已接入](../packages/ui/src/date-range/index.ts) | [1](../packages/ui/src/date-range/__tests__/zoned-range.test.tsx) | 有/有 | 21/21 | 有 |
| `descriptions` | [已接入](../packages/ui/src/descriptions/index.ts) | [1](../packages/ui/src/descriptions/__tests__/descriptions.test.tsx) | 有/有 | 5/5 | 有 |
| `dialog` | [已接入](../packages/ui/src/dialog/index.ts) | [3](../packages/ui/src/dialog/__tests__/actions.test.tsx) | 有/有 | 21/21 | 有 |
| `divider` | [已接入](../packages/ui/src/divider/index.ts) | [1](../packages/ui/src/divider/__tests__/divider.test.tsx) | 有/有 | 8/8 | 有 |
| `drawer` | [已接入](../packages/ui/src/drawer/index.ts) | [1](../packages/ui/src/drawer/__tests__/drawer.test.tsx) | 有/有 | 8/8 | 有 |
| `empty` | [已接入](../packages/ui/src/empty/index.ts) | [1](../packages/ui/src/empty/__tests__/empty.test.tsx) | 有/有 | 4/4 | 有 |
| `field-decorator` | [已接入](../packages/ui/src/field-decorator/index.ts) | [1](../packages/ui/src/field-decorator/__tests__/field.test.tsx) | 有/有 | 4/4 | 有 |
| `filter-form` | [已接入](../packages/ui/src/filter-form/index.ts) | [1](../packages/ui/src/filter-form/__tests__/filter-form.test.tsx) | 有/有 | 6/6 | 有 |
| `form` | [已接入](../packages/ui/src/form/index.ts) | [14](../packages/ui/src/form/__tests__/automatic-errors.test.tsx) | 有/有 | 33/33 | 有 |
| `grid` | [已接入](../packages/ui/src/grid/index.ts) | [1](../packages/ui/src/grid/__tests__/grid.test.tsx) | 有/有 | 6/6 | 有 |
| `hover` | [已接入](../packages/ui/src/hover/index.ts) | [1](../packages/ui/src/hover/__tests__/hover.test.tsx) | 有/有 | 3/3 | 有 |
| `icon` | [已接入](../packages/ui/src/icon/index.ts) | [1](../packages/ui/src/icon/__tests__/icon.test.tsx) | 有/有 | 10/10 | 有 |
| `image` | [已接入](../packages/ui/src/image/index.ts) | [6](../packages/ui/src/image/__tests__/gallery.test.tsx) | 有/有 | 22/22 | 有 |
| `infinite-scroll` | [已接入](../packages/ui/src/infinite-scroll/index.ts) | [1](../packages/ui/src/infinite-scroll/__tests__/infinite-scroll.test.tsx) | 有/有 | 4/4 | 有 |
| `input` | [已接入](../packages/ui/src/input/index.ts) | [4](../packages/ui/src/input/__tests__/clear-composition.test.tsx) | 有/有 | 21/21 | 有 |
| `input-number` | [已接入](../packages/ui/src/input-number/index.ts) | [5](../packages/ui/src/input-number/__tests__/clear.test.tsx) | 有/有 | 9/9 | 有 |
| `input-tag` | [已接入](../packages/ui/src/input-tag/index.ts) | [6](../packages/ui/src/input-tag/__tests__/search.test.tsx) | 有/有 | 11/11 | 有 |
| `layout` | [已接入](../packages/ui/src/layout/index.ts) | [1](../packages/ui/src/layout/__tests__/layout.test.tsx) | 有/有 | 4/4 | 有 |
| `link` | [已接入](../packages/ui/src/link/index.ts) | [1](../packages/ui/src/link/__tests__/link.test.tsx) | 有/有 | 8/8 | 有 |
| `list` | [已接入](../packages/ui/src/list/index.ts) | [4](../packages/ui/src/list/__tests__/list.test.tsx) | 有/有 | 8/8 | 有 |
| `locale` | [已接入](../packages/ui/src/locale/index.ts) | [1](../packages/ui/src/locale/__tests__/locale.test.tsx) | 有/有 | 1/1 | 语言消费专项 |
| `map` | [已有源码，暂缓验收](../packages/ui/src/map/index.ts) | [3](../packages/ui/src/map/__tests__/map.test.tsx) | 本地有/有 | 本地 4/4 | 有 |
| `mention` | [已接入](../packages/ui/src/mention/index.ts) | [11](../packages/ui/src/mention/__tests__/presentation.test.tsx) | 有/有 | 12/12 | 有 |
| `menu` | [已接入](../packages/ui/src/menu/index.ts) | [1](../packages/ui/src/menu/__tests__/menu.test.tsx) | 有/有 | 16/16 | 有 |
| `message` | [已接入](../packages/ui/src/message/index.ts) | [3](../packages/ui/src/message/__tests__/hydration.test.tsx) | 有/有 | 16/16 | 有 |
| `nav-menu` | [已接入](../packages/ui/src/nav-menu/index.ts) | [2](../packages/ui/src/nav-menu/__tests__/menu.test.tsx) | 有/有 | 12/12 | 有 |
| `notification` | [已接入](../packages/ui/src/notification/index.ts) | [2](../packages/ui/src/notification/__tests__/notification.test.tsx) | 有/有 | 5/5 | 有 |
| `overflow-list` | [已接入](../packages/ui/src/overflow-list/index.ts) | [1](../packages/ui/src/overflow-list/__tests__/layout.test.tsx) | 有/有 | 3/3 | 有 |
| `overlay` | [已接入](../packages/ui/src/overlay/index.ts) | [1](../packages/ui/src/overlay/__tests__/overlay.test.tsx) | 有/有 | 3/3 | 有 |
| `page-header` | [已接入](../packages/ui/src/page-header/index.ts) | [1](../packages/ui/src/page-header/__tests__/page-header.test.tsx) | 有/有 | 3/3 | 有 |
| `pagination` | [已接入](../packages/ui/src/pagination/index.ts) | [6](../packages/ui/src/pagination/__tests__/buttons.test.tsx) | 有/有 | 11/11 | 有 |
| `paper` | [已接入](../packages/ui/src/paper/index.ts) | [1](../packages/ui/src/paper/__tests__/paper.test.tsx) | 有/有 | 3/3 | 有 |
| `people-select` | [已接入](../packages/ui/src/people-select/index.ts) | [1](../packages/ui/src/people-select/__tests__/people-select.test.tsx) | 有/有 | 8/8 | 有 |
| `popconfirm` | [已接入](../packages/ui/src/popconfirm/index.ts) | [1](../packages/ui/src/popconfirm/__tests__/actions.test.tsx) | 有/有 | 5/5 | 有 |
| `popover` | [已接入](../packages/ui/src/popover/index.ts) | [2](../packages/ui/src/popover/__tests__/lifecycle.test.tsx) | 有/有 | 5/5 | 有 |
| `progress` | [已接入](../packages/ui/src/progress/index.ts) | [1](../packages/ui/src/progress/__tests__/progress.test.tsx) | 有/有 | 6/6 | 有 |
| `progress-group` | [已接入](../packages/ui/src/progress-group/index.ts) | [1](../packages/ui/src/progress-group/__tests__/progress-group.test.tsx) | 有/有 | 7/7 | 有 |
| `radio` | [已接入](../packages/ui/src/radio/index.ts) | [1](../packages/ui/src/radio/__tests__/radio.test.tsx) | 有/有 | 11/11 | 有 |
| `rate` | [已接入](../packages/ui/src/rate/index.ts) | [1](../packages/ui/src/rate/__tests__/rate.test.tsx) | 有/有 | 11/11 | 有 |
| `resize-box` | [已接入](../packages/ui/src/resize-box/index.ts) | [1](../packages/ui/src/resize-box/__tests__/resize-box.test.tsx) | 有/有 | 4/4 | 有 |
| `result` | [已接入](../packages/ui/src/result/index.ts) | [1](../packages/ui/src/result/__tests__/result.test.tsx) | 有/有 | 5/5 | 有 |
| `ripple` | [已接入](../packages/ui/src/ripple/index.ts) | [1](../packages/ui/src/ripple/__tests__/ripple.test.tsx) | 有/有 | 1/1 | 有 |
| `row` | [已接入](../packages/ui/src/row/index.ts) | [1](../packages/ui/src/row/__tests__/row-col.test.tsx) | 有/有 | 7/7 | 有 |
| `scheduler` | [已接入](../packages/ui/src/scheduler/index.ts) | [19](../packages/ui/src/scheduler/__tests__/scheduler.test.tsx) | 有/有 | 47/47 | 有 |
| `scrollbar` | [已接入](../packages/ui/src/scrollbar/index.ts) | [1](../packages/ui/src/scrollbar/__tests__/scrollbar.test.tsx) | 有/有 | 5/5 | 有 |
| `search` | [已接入](../packages/ui/src/search/index.ts) | [1](../packages/ui/src/search/__tests__/search.test.tsx) | 有/有 | 10/10 | 有 |
| `section` | [已接入](../packages/ui/src/section/index.ts) | [1](../packages/ui/src/section/__tests__/section.test.tsx) | 有/有 | 5/5 | 有 |
| `segmented` | [已接入](../packages/ui/src/segmented/index.ts) | [1](../packages/ui/src/segmented/__tests__/segmented.test.tsx) | 有/有 | 5/5 | 有 |
| `select` | [已接入](../packages/ui/src/select/index.ts) | [10](../packages/ui/src/select/__tests__/popup-draft.test.tsx) | 有/有 | 31/31 | 有 |
| `skeleton` | [已接入](../packages/ui/src/skeleton/index.ts) | [1](../packages/ui/src/skeleton/__tests__/skeleton.test.tsx) | 有/有 | 5/5 | 有 |
| `slider` | [已接入](../packages/ui/src/slider/index.ts) | [2](../packages/ui/src/slider/__tests__/slider.test.tsx) | 有/有 | 10/10 | 有 |
| `space` | [已接入](../packages/ui/src/space/index.ts) | [2](../packages/ui/src/space/__tests__/layout-feedback.test.tsx) | 有/有 | 10/10 | 有 |
| `split` | [已接入](../packages/ui/src/split/index.ts) | [1](../packages/ui/src/split/__tests__/split.test.tsx) | 有/有 | 2/2 | 有 |
| `split-button` | [已接入](../packages/ui/src/split-button/index.ts) | [1](../packages/ui/src/split-button/__tests__/split-button.test.tsx) | 有/有 | 9/9 | 有 |
| `statistic` | [已接入](../packages/ui/src/statistic/index.ts) | [1](../packages/ui/src/statistic/__tests__/statistic.test.tsx) | 有/有 | 7/7 | 有 |
| `steps` | [已接入](../packages/ui/src/steps/index.ts) | [1](../packages/ui/src/steps/__tests__/steps.test.tsx) | 有/有 | 9/9 | 有 |
| `switch` | [已接入](../packages/ui/src/switch/index.ts) | [2](../packages/ui/src/switch/__tests__/presentation.test.tsx) | 有/有 | 9/9 | 有 |
| `table` | [已接入](../packages/ui/src/table/index.ts) | [25](../packages/ui/src/table/__tests__/core.test.tsx) | 有/有 | 46/46 | 有 |
| `table-column-manager` | [已接入](../packages/ui/src/table-column-manager/index.ts) | [10](../packages/ui/src/table-column-manager/__tests__/manager.test.tsx) | 有/有 | 7/7 | 有 |
| `tabs` | [已接入](../packages/ui/src/tabs/index.ts) | [1](../packages/ui/src/tabs/__tests__/tabs.test.tsx) | 有/有 | 14/14 | 有 |
| `tag` | [已接入](../packages/ui/src/tag/index.ts) | [1](../packages/ui/src/tag/__tests__/feedback.test.tsx) | 有/有 | 8/8 | 有 |
| `textarea` | [已接入](../packages/ui/src/textarea/index.ts) | [3](../packages/ui/src/textarea/__tests__/native.test.tsx) | 有/有 | 11/11 | 有 |
| `theme-provider` | [已接入](../packages/ui/src/theme-provider/index.ts) | [1](../packages/ui/src/theme-provider/__tests__/scope.test.tsx) | 有/有 | 3/3 | 有 |
| `time` | [已接入](../packages/ui/src/time/index.ts) | [16](../packages/ui/src/time/__tests__/columns.test.tsx) | 有/有 | 17/17 | 有 |
| `time-range` | [已接入](../packages/ui/src/time-range/index.ts) | [8](../packages/ui/src/time/__tests__/panel.test.tsx) | 有/有 | 16/16 | 有 |
| `timeline` | [已接入](../packages/ui/src/timeline/index.ts) | [1](../packages/ui/src/timeline/__tests__/timeline.test.tsx) | 有/有 | 8/8 | 有 |
| `tooltip` | [已接入](../packages/ui/src/tooltip/index.ts) | [1](../packages/ui/src/tooltip/__tests__/tooltip.test.tsx) | 有/有 | 7/7 | 有 |
| `transfer` | [已接入](../packages/ui/src/transfer/index.ts) | [3](../packages/ui/src/transfer/__tests__/presentation.test.tsx) | 有/有 | 8/8 | 有 |
| `tree` | [已接入](../packages/ui/src/tree/index.ts) | [7](../packages/ui/src/tree/__tests__/load.test.tsx) | 有/有 | 10/10 | 有 |
| `tree-select` | [已接入](../packages/ui/src/tree-select/index.ts) | [7](../packages/ui/src/tree-select/__tests__/direct.test.tsx) | 有/有 | 12/12 | 有 |
| `trigger` | [已接入](../packages/ui/src/trigger/index.ts) | [7](../packages/ui/src/trigger/__tests__/external-reference.test.tsx) | 有/有 | 6/6 | 有 |
| `typography` | [已接入](../packages/ui/src/typography/index.ts) | [3](../packages/ui/src/typography/__tests__/edit.test.tsx) | 有/有 | 7/7 | 有 |
| `upload` | [已接入](../packages/ui/src/upload/index.ts) | [14](../packages/ui/src/upload/__tests__/activity.test.tsx) | 有/有 | 25/25 | 有 |
| `verification-code` | [已接入](../packages/ui/src/verification-code/index.ts) | [2](../packages/ui/src/verification-code/__tests__/direct.test.tsx) | 有/有 | 8/8 | 有 |
| `watermark` | [已接入](../packages/ui/src/watermark/index.ts) | [1](../packages/ui/src/watermark/__tests__/watermark.test.tsx) | 有/有 | 7/7 | 有 |

## 计数说明

- 入口组包括配置和语言等非可视模块，不能与文档菜单数、JS 导出值数或子组件数直接相加。
- 跨目录共用测试按实际导入定位：Col 位于 Row 测试中；Cedar TimeRange 位于 Time 家族测试中；Maple HighlighterProvider 位于 Code 集成测试中。
- 示例只计组件目录中有明确 zh-CN / en-US 后缀的 TSX 文件。这里的文件存在记录与网页复制验收分别维护。
- Vue 与 React 均通过 package exports 公开 `table/core` 和 `table/core/style`。这两个子路径的证据归入 Table 入口组，包含[专项测试](../packages/ui/src/table/__tests__/core.test.tsx)、[中英文网页示例](../packages/ui/src/table/EXAMPLES.zh-CN.md)及独立安装包消费验证。
