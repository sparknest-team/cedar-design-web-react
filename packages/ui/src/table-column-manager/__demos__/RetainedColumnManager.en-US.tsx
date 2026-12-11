import { type ComponentRef, useRef, useState } from "react";

type ColumnSelection = { dataIndex: string; title?: string };

const order = { dataIndex: "id", title: "Order number" };
const status = { dataIndex: "status", title: "Status" };
const carrier = { dataIndex: "carrier", title: "Carrier" };
const options = [order, status, carrier];

export default function RetainedColumnManager() {
  const manager = useRef<ComponentRef<typeof CTableColumnManager>>(null);
  const [saved, setSaved] = useState<ComponentRef<typeof CTableColumnManager> | null>(null);
  const [selected, setSelected] = useState<ColumnSelection[]>([order]);
  const [result, setResult] = useState("");
  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" onClick={() => setSaved(manager.current)}>Save instance methods</CButton>
        <CButton size="sm" variant="outline" onClick={() => setSelected([order, status])}>Set order number and status</CButton>
        <CButton size="sm" variant="outline" onClick={() => setSelected([order, status, carrier])}>Add carrier</CButton>
        <CButton size="sm" variant="outline" disabled={!saved} onClick={() => saved?.resetInitialKeys()}>Reset comparison baseline</CButton>
        <CButton
          size="sm"
          disabled={!saved}
          onClick={() => setResult(saved?.getResult().columns.map((column) => column.title).join(" / ") ?? "")}
        >
          Read column order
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
