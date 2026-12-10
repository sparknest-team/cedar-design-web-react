import { type ComponentRef, useRef, useState } from "react";

type ColumnSelection = { dataIndex: string; title?: string };

const order = { dataIndex: "id", title: "订单编号" };
const status = { dataIndex: "status", title: "状态" };
const carrier = { dataIndex: "carrier", title: "承运商" };
const options = [order, status, carrier];

export default function RetainedColumnManager() {
  const manager = useRef<ComponentRef<typeof CTableColumnManager>>(null);
  const [saved, setSaved] = useState<ComponentRef<typeof CTableColumnManager> | null>(null);
  const [selected, setSelected] = useState<ColumnSelection[]>([order]);
  const [result, setResult] = useState("");
  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" onClick={() => setSaved(manager.current)}>保存实例方法</CButton>
        <CButton size="sm" variant="outline" onClick={() => setSelected([order, status])}>更新为订单编号与状态</CButton>
        <CButton size="sm" variant="outline" onClick={() => setSelected([order, status, carrier])}>加入承运商</CButton>
        <CButton size="sm" variant="outline" disabled={!saved} onClick={() => saved?.resetInitialKeys()}>重设比较基线</CButton>
        <CButton
          size="sm"
          disabled={!saved}
          onClick={() => setResult(saved?.getResult().columns.map((column) => column.title).join(" / ") ?? "")}
        >
          读取列顺序
        </CButton>
      </CSpace>
      <output aria-live="polite">{result}</output>
      <CTableColumnManager
        ref={manager}
        inline
        value={selected}
        options={options}
        columns={[order, status]}
        insertAt={{ dataIndex: "id", side: "left" }}
        onValueChange={setSelected}
      />
    </CSpace>
  );
}
