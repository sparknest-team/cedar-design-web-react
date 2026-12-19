# 组件迁移进度

各 Vue 入口对应的 React 实现、交互测试、中英文示例、打包消费结果和待验收项，统一记录在[组件重写进度](REWRITE-PROGRESS.md)。

源码入口覆盖、共用测试归属和中英文示例文件盘点见[源码覆盖盘点](SOURCE-COVERAGE.md)。入口覆盖与逐项行为验收分别登记。

## 常用属性对应

| Vue | React |
| --- | --- |
| Checkbox 的 `modelValue`、`defaultValue` | `checked`、`defaultChecked` |
| FormItem 的 `for` | `htmlFor` |
| Input、InputPassword 等原生输入的 `autofocus`、`enterkeyhint` | `autoFocus`、`enterKeyHint` |
| Carousel 的 `ariaLabel` | `aria-label` |

## 圆角与几何形状统一（shape 与皮肤分层）

常规圆角由全局皮肤 / 组件圆角 Token 定基调，局部几何形态统一由 `shape` 枚举控制，不再在常规业务控件上提供布尔 `round`，不保留兼容别名：

| 组件 / 导出 | 原 API / Token | 新 API / Token | 破坏性迁移说明 |
| --- | --- | --- | --- |
| `Button` | `round: boolean`（原仅渲染 `1:1` 正圆，类名 `--round`） | `shape?: 'default' \| 'rounded' \| 'pill' \| 'circle'`（类名 `--shape-{rounded\|pill\|circle}`） | 原 `<Button round>` 改为 `<Button shape="circle">`；带文字胶囊按钮使用 `shape="pill"`；在胶囊默认皮肤下局部回退常规圆角矩形使用 `shape="rounded"`；常规按钮省略 `shape` 以跟随 `--c-button-border-radius` |
| `ButtonGroup` / `SplitButton` | 无 `shape` | `shape?: 'default' \| 'rounded' \| 'pill'`（默认 `'default'`） | 支持连体胶囊分段按钮组（`shape="pill"`）及向子 `Button` 提供默认 `shape` 上下文 |
| `Tag` | `round: boolean`、`--c-tag-round-radius`（`100px`） | `shape?: 'default' \| 'rounded' \| 'pill'`（默认 `'default'`，类名 `--shape-{rounded\|pill}`） | 原 `<Tag round>` 改为 `<Tag shape="pill">`；删除公开变量 `--c-tag-round-radius`，胶囊形直接消费系统角色 `--c-sys-radius-pill`，默认圆角继续消费 `--c-tag-border-radius` |
| `Search` | `shape: 'square' \| 'round'`（Cedar 原默认 `'square'`） | `shape?: 'default' \| 'rounded' \| 'pill'`（默认 `'default'`） | 原 `shape="square"` 改为 `shape="rounded"`，原 `shape="round"` 改为 `shape="pill"`；平台默认形态下沉到 `--c-search-field-border-radius`（默认 `var(--c-sys-radius-md)`） |
| 公共常量 | `BORDER_SHAPES` / `BorderShape` | `controlShapes` / `ControlShape`、`buttonShapes` / `ButtonShape` | 移除未消费的旧常量，统一导出共享形状集合与类型 |
