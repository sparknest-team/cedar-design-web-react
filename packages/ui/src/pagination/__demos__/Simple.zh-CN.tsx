import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function Simple() {
  const [page, setPage] = useState(3);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <CPagination total={200} modelValue={page} onChange={setPage} simple showTotal showPageSize />
      </div>
    </CConfigProvider>
  );
}
