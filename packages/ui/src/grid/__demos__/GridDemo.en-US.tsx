import { useState } from "react";

const regions = ["North", "East", "South", "West"];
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
            {overflow ? "Show all regions" : "Show fewer regions"}
          </CButton>
        )}
      </CGrid.Item>
    </CGrid>
  );
}
