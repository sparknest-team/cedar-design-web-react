# Pagination

Navigate, enter a page number, or change the page size to update the order list.

```tsx
import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const orders = Array.from({ length: 23 }, (_, i) => `Order ${i + 1}`);

export default function OrderPages() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(5);
  const start = (page - 1) * size;
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section aria-label="Order list">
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
