# Drawer

Copy the saved filters into a draft when opening the drawer. Apply the draft in onConfirm. If the user cancels, reopening the drawer restores the last saved filters.

```tsx
import { useState } from "react";

export default function DeliveryFilters() {
  const [open, setOpen] = useState(false);
  const [nextDay, setNextDay] = useState(false);
  const [draft, setDraft] = useState(false);
  return <section>
    <button type="button" onClick={() => { setDraft(nextDay); setOpen(true); }}>Review filters</button>
    <CDrawer open={open} onOpenChange={setOpen} title="Delivery filters" width={320}
      confirmButtonText="Apply" cancelButtonText="Cancel" closeButtonAriaLabel="Close filter panel"
      onConfirm={() => setNextDay(draft)}>
      <label><input type="checkbox" checked={draft} onChange={event => setDraft(event.target.checked)}/> Next-day delivery only</label>
    </CDrawer>
    <output>{nextDay ? "Applied" : ""}</output>
  </section>;
}
```

See the [complete example index](EXAMPLES.en-US.md).

[API reference](API.en-US.md)
