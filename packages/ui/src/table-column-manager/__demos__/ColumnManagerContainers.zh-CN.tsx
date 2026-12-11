import { useState } from "react";
import { useTableColumnManager } from "@cedar-design/ui-react/table-column-manager";

const columns = [
  { dataIndex: "name", title: "商品", manager: { required: true } },
];
const candidates = [{ dataIndex: "stock", title: "库存" }];
const inventory = [{ key: "A1", name: "包装胶带", stock: 32 }];
const title = "管理库存列";

export default function ColumnManagerContainers() {
  const manager = useTableColumnManager({ defaultColumns: columns, columnDefinitions: candidates });
  const [inline, setInline] = useState(false);

  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap size={8}>
        <CButton variant="outline" onClick={() => { setInline(false); manager.open(); }}>
          打开抽屉
        </CButton>
        <CButton variant="outline" onClick={() => { setInline(true); manager.open(); }}>
          打开弹窗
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
