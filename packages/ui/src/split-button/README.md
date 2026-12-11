# 分裂按钮

```tsx
import { useState } from "react";

export default function SaveActions() {
  const [result, setResult] = useState("");
  return <section>
    <CSplitButton onClick={() => setResult("已保存")}
      content={<CMenuOption value="copy">另存副本</CMenuOption>}
      onSelect={value => { if (value === "copy") setResult("已保存副本"); }}>
      保存
    </CSplitButton>
    <output>{result}</output>
  </section>;
}
```
