import { useRef, useState } from "react";
import {
  stateFromColumns,
  type ColumnDefinitions,
  type ColumnManagerItem,
  type ColumnManagerResult,
  type TableColumnManagerInstance,
} from "@cedar-design/ui-react/table-column-manager";

type TableColumn = ColumnManagerResult["columns"][number];

const columnDefinitions: ColumnDefinitions = [
  {
    title: "基础信息",
    key: "basic",
    children: [
      { dataIndex: "name", title: "姓名", required: true, tip: "必选列" },
      { dataIndex: "salary", title: "薪资" },
      { dataIndex: "email", title: "邮箱" },
    ],
  },
  {
    title: "扩展信息",
    key: "extra",
    children: [
      { dataIndex: "address", title: "地址" },
      { dataIndex: "department", title: "部门" },
      { dataIndex: "action", title: "操作" },
    ],
  },
];

const data = [
  {
    key: "1",
    name: "张三",
    salary: "25,000",
    email: "zhangsan@example.com",
    address: "北京市海淀区知春路",
    department: "产品研发部",
    action: "查看",
  },
  {
    key: "2",
    name: "李四",
    salary: "22,000",
    email: "lisi@example.com",
    address: "上海市浦东新区张江路",
    department: "质量保障部",
    action: "查看",
  },
];

export default function ColumnManagerContainers() {
  const [visible, setVisible] = useState(false);
  const [container, setContainer] = useState<"drawer" | "dialog">("drawer");
  const dialogManagerRef = useRef<TableColumnManagerInstance>(null);

  const [columns, setColumns] = useState<TableColumn[]>([
    { dataIndex: "name", title: "姓名", width: 120, fixed: "left" },
    { dataIndex: "salary", title: "薪资", width: 100 },
    { dataIndex: "address", title: "地址" },
  ]);
  const [items, setItems] = useState<ColumnManagerItem[]>(() => stateFromColumns(columns, columnDefinitions).items);

  const openAs = (type: "drawer" | "dialog") => {
    setItems(stateFromColumns(columns, columnDefinitions).items);
    setContainer(type);
    setVisible(true);
  };

  const handleConfirm = (result: ColumnManagerResult) => {
    setColumns(result.columns);
    setVisible(false);
  };

  return (
    <CSpace direction="column" size="md">
      <CAlert status="info" showIcon={false}>
        <code>CTableColumnManager</code> 自身包含抽屉；弹窗场景传入 <code>inline</code> 后以内联面板形式放入自定义容器。
      </CAlert>

      <CSpace wrap size={8} justify="flex-end">
        <CButton variant="outline" onClick={() => openAs("drawer")}>
          抽屉管理列
        </CButton>
        <CButton variant="outline" onClick={() => openAs("dialog")}>
          弹窗管理列
        </CButton>
      </CSpace>

      <CTable columns={columns} data={data} pagination={false} size="xs" />

      {container === "drawer" ? (
        <CTableColumnManager
          open={visible}
          onOpenChange={setVisible}
          value={items}
          onValueChange={setItems}
          columns={columns}
          options={columnDefinitions}
          drawerTitle="列管理"
          onConfirm={handleConfirm}
        />
      ) : (
        <CDialog
          open={visible}
          onOpenChange={setVisible}
          title="列管理"
          width={720}
          flush
          unmountOnClose
          onConfirm={() => {
            const result = dialogManagerRef.current?.getResult();
            if (result) setColumns(result.columns);
          }}
        >
          <div style={{ height: 480 }}>
            <CTableColumnManager
              ref={dialogManagerRef}
              inline
              value={items}
              onValueChange={setItems}
              columns={columns}
              options={columnDefinitions}
            />
          </div>
        </CDialog>
      )}
    </CSpace>
  );
}
