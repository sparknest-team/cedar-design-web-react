import { useState } from "react";
import { useTableColumnManager } from "@cedar-design/ui-react/table-column-manager";

const columns = [
  { dataIndex: "name", title: "Item", manager: { required: true } },
];
const candidates = [{ dataIndex: "stock", title: "In stock" }];
const inventory = [{ key: "A1", name: "Packing tape", stock: 32 }];
const title = "Manage inventory columns";

export default function ColumnManagerContainers() {
  const manager = useTableColumnManager({ defaultColumns: columns, columnDefinitions: candidates });
  const [inline, setInline] = useState(false);

  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap size={8}>
        <CButton variant="outline" onClick={() => { setInline(false); manager.open(); }}>
          Open drawer
        </CButton>
        <CButton variant="outline" onClick={() => { setInline(true); manager.open(); }}>
          Open dialog
        </CButton>
      </CSpace>
      <CTable data={inventory} columns={manager.columns} pagination={false} />
      {inline ? (
        <CDialog
          open={manager.managerVisible}
          title={title}
          width="min(680px, calc(100vw - 32px))"
          onOpenChange={manager.managerProps.onOpenChange}
          onConfirm={() => manager.confirm()}
        >
          <CTableColumnManager ref={manager.managerRef} {...manager.managerProps} inline />
        </CDialog>
      ) : (
        <CTableColumnManager ref={manager.managerRef} {...manager.managerProps} drawerTitle={title} />
      )}
    </CSpace>
  );
}
