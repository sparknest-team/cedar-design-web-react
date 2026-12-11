# Delivery guide

```tsx
import { useId } from "react";

export default function GuideContents() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const container = "guide-" + id;
  return <section>
    <CAnchor role="navigation" aria-label="Delivery guide" scrollContainer={"#" + container} changeHash={false}>
      <CAnchor.Link href={"#" + container + "-prepare"} title="Prepare parcel" />
      <CAnchor.Link href={"#" + container + "-pickup"} title="Schedule pickup" />
    </CAnchor>
    <div id={container} style={{height: 160, overflowY: "auto"}}>
      <section id={container + "-prepare"} style={{minHeight: 180}}><h3>Prepare parcel</h3></section>
      <section id={container + "-pickup"} style={{minHeight: 180}}><h3>Schedule pickup</h3></section>
    </div>
  </section>;
}
```
