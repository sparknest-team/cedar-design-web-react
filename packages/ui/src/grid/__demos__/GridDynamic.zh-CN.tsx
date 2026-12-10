import { useRef, useState } from "react";

export default function GridDynamic() {
  const [items, setItems] = useState([1, 2, 3, 4]);
  const [collapsed, setCollapsed] = useState(true);
  const next = useRef(5);
  function prepend() {
    const id = next.current++;
    setItems(values => [id, ...values]);
  }
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CSpace wrap align="center" size={12}>
        <CButton size="sm" onClick={prepend}>在开头插入</CButton>
        <CButton size="sm" disabled={items.length===0} onClick={() => setItems(values => values.slice(1))}>移除首项</CButton>
        <CButton size="sm" onClick={() => setItems(values => [...values].reverse())}>反转顺序</CButton>
        <CCheckbox checked={collapsed} onValueChange={next => setCollapsed(next === true)}>折叠多余行</CCheckbox>
      </CSpace>
      <CGrid cols={3} colGap={8} rowGap={8} collapsed={collapsed} collapsedRows={1}
        role="group" aria-label="交付草稿">
        {items.map(item => (
          <CGrid.Item key={item}>
            <div style={{ display: "grid", gap: 4, minWidth: 0 }}>
              <span>条目 {item}</span>
              <CInput size="sm" aria-label={"条目 " + item} />
            </div>
          </CGrid.Item>
        ))}
        <CGrid.Item suffix>
          {({overflow}) => <output aria-live="polite">{overflow ? "还有隐藏条目" : "已全部显示"}</output>}
        </CGrid.Item>
      </CGrid>
    </CSpace>
  );
}
