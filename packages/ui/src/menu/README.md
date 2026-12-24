# 菜单

[API 参考](./API.zh-CN.md)

子菜单跟随触发项的阅读方向。RTL 下按左键进入子菜单，按右键返回触发项。菜单打开期间切换方向，弹出位置和方向键随之更新。焦点位于菜单内的文本框时，Home 和 End 保留原生光标移动行为。

菜单面板、选项后缀、分组标题、分隔线和页脚都使用 ConfigProvider 配置的类名前缀。

```tsx
import { useState } from "react";

export default function ExportMenu() {
  const [format, setFormat] = useState("CSV");
  return <section>
    <CMenu modelValue={format} options={[
      {label:"CSV", value:"CSV"}, {label:"PDF", value:"PDF"}
    ]} onSelect={value => setFormat(String(value))}
      renderReference={({ bindReference }) => (
        <CSpace wrap size={8}>
          <CButton size="sm" onClick={() => setFormat("CSV")}>重置格式</CButton>
          <CButton size="sm" {...bindReference()}>导出格式</CButton>
        </CSpace>
      )} />
    <output>已选格式 {format}</output>
  </section>;
}
```

`popupMaxHeight` 控制根菜单和各级子菜单的高度。Escape 请求关闭根菜单时触发 `onKeyEscape`。当子菜单在最上层时，Escape 先关闭该子菜单。
