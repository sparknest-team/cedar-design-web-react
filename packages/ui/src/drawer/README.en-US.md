# Drawer

Copy the saved filters into a draft when opening the drawer. Apply the draft in `onConfirm`. If the user cancels, reopening the drawer restores the last saved filters.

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
        Review filters
      </CButton>
      <CDrawer
        open={open}
        onOpenChange={setOpen}
        title="Delivery filters"
        width={320}
        confirmButtonText="Apply"
        cancelButtonText="Cancel"
        closeButtonAriaLabel="Close filter panel"
        onConfirm={() => setNextDay(draft)}
      >
        <CCheckbox
          checked={draft}
          onValueChange={(value) => setDraft(value === true)}
        >
          Next-day delivery only
        </CCheckbox>
      </CDrawer>
      <output>{nextDay ? "Applied" : ""}</output>
    </section>
  );
}
```

See the [complete example index](EXAMPLES.en-US.md).

[API reference](API.en-US.md)
