# Drawer

打开抽屉时复制已保存的筛选条件，在抽屉里编辑草稿。使用 `onConfirm` 保存草稿，取消后重新打开会显示上次保存的条件。

```tsx
import { useState } from "react";

export default function DeliveryFilters() {
  const [open, setOpen] = useState(false);
  const [nextDay, setNextDay] = useState(false);
  const [draft, setDraft] = useState(false);
  return (
    <section>
      <CButton
        onClick={() => {
          setDraft(nextDay);
          setOpen(true);
        }}
      >
        查看筛选条件
      </CButton>
      <CDrawer
        open={open}
        onOpenChange={setOpen}
        title="配送筛选"
        width={320}
        confirmButtonText="应用"
        cancelButtonText="取消"
        closeButtonAriaLabel="关闭筛选面板"
        onConfirm={() => setNextDay(draft)}
      >
        <CCheckbox
          checked={draft}
          onValueChange={(value) => setDraft(value === true)}
        >
          仅显示次日达
        </CCheckbox>
      </CDrawer>
      <output>{nextDay ? "已应用" : ""}</output>
    </section>
  );
}
```

查看[完整示例](EXAMPLES.zh-CN.md)。

[API 参考](API.zh-CN.md)
