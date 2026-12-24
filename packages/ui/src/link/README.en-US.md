# Link

Use a native link to navigate. A disabled or loading link is skipped during keyboard navigation. Pass an element to `icon` for a custom icon.

```tsx
import { useState } from "react";

export default function GuideLink() {
  const [enabled, setEnabled] = useState(true);
  return (
    <CSpace direction="column" align="flex-start" size="sm">
      <CCheckbox checked={enabled} onValueChange={next => setEnabled(next === true)}>
        Enable guide link
      </CCheckbox>
      <CLink
        href="https://react.dev/learn"
        target="_blank"
        rel="noopener noreferrer"
        icon
        disabled={!enabled}
        status="primary"
        underline="hover"
      >
        React guide
      </CLink>
    </CSpace>
  );
}
```
