import { useState } from "react";
import { resolveItemData, setItemVisible } from "@cedar-design/ui-react/grid/utils";

const regions = ["North", "East", "South", "West"];

export default function GridVisibleItems() {
  const [cols, setCols] = useState(3);
  const [collapsed, setCollapsed] = useState(true);
  const itemDataList = [...regions.map(() => ({ span: 1, offset: 0 })), { span: 1, offset: 0, suffix: true }]
    .map(item => resolveItemData(cols, item));
  const { displayIndexList } = setItemVisible({ cols, collapsed, collapsedRows: 1, itemDataList });
  const visibleRegions = displayIndexList.flatMap(index => regions[index] === undefined ? [] : [regions[index]]);

  return (
    <CSpace direction="column" block align="stretch" size={12} aria-label="Calculate visible grid items">
      <CSpace align="center">
        <span>Columns</span>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Columns"
          value={cols}
          options={[{ label: "3", value: 3 }, { label: "5", value: 5 }]}
          onValueChange={next => { if (typeof next === "number") setCols(next); }}
        />
      </CSpace>
      <CGrid cols={cols} colGap={8} collapsed={collapsed} collapsedRows={1}>
        {regions.map(region => <CGrid.Item key={region}>{region}</CGrid.Item>)}
        <CGrid.Item suffix>
          <CButton block size="sm" variant="outline" onClick={() => setCollapsed(next => !next)} aria-expanded={!collapsed}>
            {collapsed ? "Expand regions" : "Collapse regions"}
          </CButton>
        </CGrid.Item>
      </CGrid>
      <p style={{ margin: 0 }}>Visible regions <output>{visibleRegions.join(" / ")}</output></p>
    </CSpace>
  );
}
