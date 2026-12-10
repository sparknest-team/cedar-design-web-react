import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function PaginationDemo() {
  const [page, setPage] = useState(1);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <CPagination total={50} modelValue={page} onChange={setPage} />
        <span>当前页： {page}</span>
      </div>
    </CConfigProvider>
  );
}
