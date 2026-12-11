# 配送指南

```tsx
import { useId } from "react";

export default function GuideContents() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const container = "guide-" + id;
  return <section>
    <CAnchor role="navigation" aria-label="配送指南" scrollContainer={"#" + container} changeHash={false}>
      <CAnchor.Link href={"#" + container + "-prepare"} title="准备包裹" />
      <CAnchor.Link href={"#" + container + "-pickup"} title="安排取件" />
    </CAnchor>
    <div id={container} style={{height: 160, overflowY: "auto"}}>
      <section id={container + "-prepare"} style={{minHeight: 180}}><h3>准备包裹</h3></section>
      <section id={container + "-pickup"} style={{minHeight: 180}}><h3>安排取件</h3></section>
    </div>
  </section>;
}
```
