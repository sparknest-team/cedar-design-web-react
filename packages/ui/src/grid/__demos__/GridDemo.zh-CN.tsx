import { useState } from "react";

const regions = ["北区", "东区", "南区", "西区"];
export default function RegionCoverage() {
  const [collapsed, setCollapsed] = useState(true);
  return (
    <CGrid cols={{ xs: 2, md: 4 }} rowGap={8} colGap={12} collapsed={collapsed}>
      {regions.map((region) => (
        <CGrid.Item key={region}>{region}</CGrid.Item>
      ))}
      <CGrid.Item suffix>
        {({ overflow }) => (
          <CButton
            block
            size="sm"
            variant="outline"
            aria-expanded={!collapsed}
            onClick={() => setCollapsed((value) => !value)}
          >
            {overflow ? "显示全部区域" : "收起区域"}
          </CButton>
        )}
      </CGrid.Item>
    </CGrid>
  );
}
