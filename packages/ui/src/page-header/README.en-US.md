# Page header

```tsx
import { useState } from "react";

export default function ProjectHeader() {
  const [details, setDetails] = useState(true);
  return <CPageHeader title={details ? "Release plan" : "Projects"} showBack={details}
    backButtonAriaLabel="Back to projects" onBack={() => setDetails(false)}>
    {!details && <button type="button" onClick={() => setDetails(true)}>Open release plan</button>}
  </CPageHeader>;
}
```
