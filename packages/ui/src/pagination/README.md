# 分页

翻页、输入页码或调整每页条数，订单列表随之更新。

```tsx
import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const orders = Array.from({ length: 23 }, (_, i) => `订单 ${i + 1}`);

export default function OrderPages() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(5);
  const start = (page - 1) * size;
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section aria-label="订单列表">
        <ol start={start + 1}>
          {orders.slice(start, start + size).map(order => <li key={order}>{order}</li>)}
        </ol>
        <CPagination total={orders.length} modelValue={page} pageSize={size}
          pageSizeOptions={[5, 10]} onChange={setPage} onPageSizeChange={setSize}
          showPageSize showJumper showTotal />
      </section>
    </CConfigProvider>
  );
}
```
