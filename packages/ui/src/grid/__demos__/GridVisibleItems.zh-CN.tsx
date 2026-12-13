import { useState } from "react";
import { resolveItemData, setItemVisible } from "@cedar-design/ui-react/grid/utils";

const regions = ["北区", "东区", "南区", "西区"];

export default function GridVisibleItems() {
  const [cols, setCols] = useState(3);
  const [collapsed, setCollapsed] = useState(true);
  const itemDataList = [...regions.map(() => ({ span: 1, offset: 0 })), { span: 1, offset: 0, suffix: true }]
    .map(item => resolveItemData(cols, item));
  const { displayIndexList } = setItemVisible({ cols, collapsed, collapsedRows: 1, itemDataList });
  const visibleRegions = displayIndexList.flatMap(index => regions[index] === undefined ? [] : [regions[index]]);

  return (
    <CSpace direction="column" block align="stretch" size={12} aria-label="计算网格可见区域">
      <CSpace align="center">
        <span>列数</span>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="列数"
          value={cols}
          options={[{ label: "3", value: 3 }, { label: "5", value: 5 }]}
          onValueChange={next => { if (typeof next === "number") setCols(next); }}
        />
      </CSpace>
      <CGrid cols={cols} colGap={8} collapsed={collapsed} collapsedRows={1}>
        {regions.map(region => <CGrid.Item key={region}>{region}</CGrid.Item>)}
        <CGrid.Item suffix>
          <CButton block size="sm" variant="outline" onClick={() => setCollapsed(next => !next)} aria-expanded={!collapsed}>
            {collapsed ? "展开区域" : "折叠区域"}
          </CButton>
        </CGrid.Item>
      </CGrid>
      <p style={{ margin: 0 }}>可见区域 <output>{visibleRegions.join(" / ")}</output></p>
    </CSpace>
  );
}
