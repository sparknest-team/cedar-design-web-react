# 内置主题

```tsx
import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

type Brand = "default" | "firefly";

export default function BrandPreview() {
  const [brand, setBrand] = useState<Brand>("default");
  const [dark, setDark] = useState(false);
  return (
    <CThemeProvider theme={Themes[brand][dark ? "dark" : "light"]}>
      <CSpace align="center" size={12}>
        <CRadioGroup
          aria-label="品牌预设"
          variant="enclosed"
          size="sm"
          value={brand}
          options={[
            { label: "默认", value: "default" },
            { label: "Firefly", value: "firefly" },
          ]}
          onChange={next => setBrand(next === "firefly" ? "firefly" : "default")}
        />
        <CCheckbox checked={dark} onChange={checked => setDark(checked === true)}>
          深色模式
        </CCheckbox>
        <CButton status="primary">预览</CButton>
      </CSpace>
    </CThemeProvider>
  );
}
```

## CSS 变量分层与全局共享原型

通过 `CThemeProvider` 的 `styleVars` 定制外观时，变量按四层职责划分：

| 层级 | 命名示例 | 适用场景与覆盖约束 |
| --- | --- | --- |
| Foundation 色阶 | `--c-primary-1` … `--c-primary-10` | 品牌底层色板与中性灰阶刻度 |
| System 语义与共享原型 | `--c-sys-color-accent`、`--c-sys-popup-border-radius`、`--c-sys-option-border-radius`、`--c-sys-control-border-radius` | **跨组件一行联动**：同时控制公开弹层、下拉选项及内部共享子面板（多选已选项浮层、字段展示／编辑浮层）的圆角、描边、阴影与选中高亮，无需逐个组件重复书写 |
| Component 公开变量 | `--c-button-border-radius`、`--c-dialog-background-color`、`--c-field-border-radius` | 定向定制单个组件或表单外壳，边界最可控 |
| Internal 内部变量 | `--c-internal-*`（及驼峰 `cInternal*`） | **严禁覆盖**：用于组件内部状态寄存器、父子节点联动计算与 JS 运行时测量，`StyleVars` 类型会在编译期通过 `never` 直接拦截 |

### 常用共享原型变量（System Archetypes）

| 变量名 | 默认映射 | 联动范围 |
| --- | --- | --- |
| `--c-sys-color-accent` | `var(--c-sys-color-action-primary)` | 勾选／单选、滑块、焦点环与日期选择高亮强调色 |
| `--c-sys-control-border-radius` / `control-border-width` | `var(--c-sys-radius-md)` / `var(--c-sys-border-width)` | 输入框、选择器触发器与已选项标签基础圆角与线宽 |
| `--c-sys-popup-border-radius` / `popup-border-color` / `popup-border-width` / `popup-shadow` | `radius-md` / `color-border-subtle` / `border-width` / `shadow-md` | 下拉弹层、Popover、多选已选项浮层与字段展示面板的统一圆角、边框与阴影 |
| `--c-sys-option-border-radius` / `option-background-hover` / `option-background-selected` | `radius-sm` / `color-state-hover` / `color-state-selected` | 下拉菜单项、选择器选项、已选项列表行及日期单元格的圆角与悬停／选中底色 |
| `--c-sys-surface-card-border-radius` / `surface-card-border-color` / `surface-card-border-width` / `surface-card-shadow` | `radius-md` / `color-border-default` / `border-width` / `none` | Card 等承载型卡片容器的共享圆角、边框与阴影 |
