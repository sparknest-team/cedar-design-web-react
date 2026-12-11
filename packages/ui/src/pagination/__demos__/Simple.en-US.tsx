import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function Simple() {
  const [page, setPage] = useState(3);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <CPagination total={200} modelValue={page} onChange={setPage} simple showTotal showPageSize />
      </div>
    </CConfigProvider>
  );
}
