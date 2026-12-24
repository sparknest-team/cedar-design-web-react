const rows = [
  ["2025 Q4", "26.25", "+64.2%", "26.5%", "-0.03"],
  ["2026 Q1", "18.12", "-31.0%", "24.6%", "0.82"],
  ["2026 Q2", "16.77", "-7.4%", "25.1%", "-0.12"],
];

const columns = [
  { title: "Quarter", dataIndex: "quarter", width: 120 },
  { title: "Revenue(hundred million)", dataIndex: "revenue", width: 100 },
  { title: "Quarter-over-quarter", dataIndex: "growth", width: 100 },
  { title: "Gross margin", dataIndex: "margin", width: 100 },
  { title: "Net profit(hundred million)", dataIndex: "profit", width: 100 },
];

const data = rows.map(([quarter, revenue, growth, margin, profit]) => ({
  key: quarter,
  quarter,
  revenue,
  growth,
  margin,
  profit,
}));

export default function CardNestedTabs() {
  return (
    <CCard
      title="Third-quarter outlook"
      headingLevel={2}
      elevation={false}
      style={{ inlineSize: "100%", minInlineSize: 0 }}
      titleAction={<span style={{ whiteSpace: "nowrap", fontSize: 12 }}>2026-08</span>}
    >
      <CTabs defaultValue="performance" itemStyle={{ padding: "16px 0 0" }} tabListAriaLabel="Analysis dimension">
        <CTabPane name="industry" title="Supply chain">
          <CSection title="Supply chain trends" size="sm" headingLevel={3}>
            <CSpace direction="column" size="lg" align="stretch">
              <CSection title="Upstream · Raw materials" size="sm" headingLevel={4} variant="plain" showMarker>
                <p style={{ margin: 0 }}>Track changes in copper, steel and plastic costs.</p>
              </CSection>
              <CSection title="Downstream · Retail channels" size="sm" headingLevel={4} variant="plain" showMarker>
                <p style={{ margin: 0 }}>Track inventory, promotions and new product sales.</p>
              </CSection>
            </CSpace>
          </CSection>
        </CTabPane>
        <CTabPane name="performance" title="Performance">
          <CSpace direction="column" size="lg" align="stretch">
            <CSection title="Quarterly figures (from cumulative totals)" size="sm" headingLevel={3}>
              <CTable columns={columns} data={data} pagination={false} />
              <p style={{ margin: "8px 0 0" }}>Sample data · Unit: CNY 100 million</p>
            </CSection>
            <CSection title="Business summary" size="sm" headingLevel={3}>
              <p style={{ margin: 0 }}>Quarterly revenue 16.77 hundred million yuan, gross margin 25.1%.</p>
            </CSection>
          </CSpace>
        </CTabPane>
        <CTabPane name="capital" title="Holdings and flows">
          <CSection title="Fund flows" size="sm" headingLevel={3}>
            Institutional holdings are not yet available for this period.
          </CSection>
        </CTabPane>
        <CTabPane name="technical" title="Technology">
          <CSection title="Technical analysis" size="sm" headingLevel={3}>
            No technical analysis data.
          </CSection>
        </CTabPane>
      </CTabs>
    </CCard>
  );
}
