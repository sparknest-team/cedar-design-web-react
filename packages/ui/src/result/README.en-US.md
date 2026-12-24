# Result

Use a status graphic, title and supporting content to describe an outcome. A custom icon renderer receives the normalized image size.

```tsx
import { useState } from "react";
import { resultStatuses, type ResultStatus } from "@cedar-design/ui-react/result";

const titles: Record<ResultStatus, string> = {
  "info": "Information",
  "success": "Saved",
  "warning": "Warning",
  "danger": "Failed",
  "question": "Confirmation required",
  "empty": "No results",
  "403": "Access denied",
  "404": "Page not found",
  "500": "Server error"
};

export default function ResultPreview() {
  const [status, setStatus] = useState<ResultStatus>("success");
  return <section>
    <CFormItem label="Result status">
      <CSelect aria-label="Result status" value={status} onValueChange={value => { if (value) setStatus(value as ResultStatus); }}>
        {resultStatuses.map(value => <COption value={value} label={titles[value]} key={value} />)}
      </CSelect>
    </CFormItem>
    <CResult status={status} title={titles[status]} imageSize={88}
      extra={<CButton onClick={() => setStatus("success")}>Show saved result</CButton>}/>
  </section>;
}
```

[API reference](API.en-US.md)
