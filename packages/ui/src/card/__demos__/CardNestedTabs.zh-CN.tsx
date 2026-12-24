const rows = [
  ["2025 Q4", "26.25", "+64.2%", "26.5%", "-0.03"],
  ["2026 Q1", "18.12", "-31.0%", "24.6%", "0.82"],
  ["2026 Q2", "16.77", "-7.4%", "25.1%", "-0.12"],
];

const columns = [
  { title: "单季", dataIndex: "quarter", width: 120 },
  { title: "营收(亿)", dataIndex: "revenue", width: 100 },
  { title: "环比", dataIndex: "growth", width: 100 },
  { title: "毛利率", dataIndex: "margin", width: 100 },
  { title: "净利(亿)", dataIndex: "profit", width: 100 },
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
      title="三季报前瞻"
      headingLevel={2}
      elevation={false}
      style={{ inlineSize: "100%", minInlineSize: 0 }}
      titleAction={<span style={{ whiteSpace: "nowrap", fontSize: 12 }}>2026-08</span>}
    >
      <CTabs defaultValue="performance" itemStyle={{ padding: "16px 0 0" }} tabListAriaLabel="分析维度">
        <CTabPane name="industry" title="产业链">
          <CSection title="产业链观察" size="sm" headingLevel={3}>
            <CSpace direction="column" size="lg" align="stretch">
              <CSection title="上游 · 原材料" size="sm" headingLevel={4} variant="plain" showMarker>
                <p style={{ margin: 0 }}>关注铜、钢材与塑料采购成本变化。</p>
              </CSection>
              <CSection title="下游 · 终端渠道" size="sm" headingLevel={4} variant="plain" showMarker>
                <p style={{ margin: 0 }}>关注渠道库存、促销节奏与新品销售表现。</p>
              </CSection>
            </CSpace>
          </CSection>
        </CTabPane>
        <CTabPane name="performance" title="业绩">
          <CSpace direction="column" size="lg" align="stretch">
            <CSection title="单季还原（累计相减）" size="sm" headingLevel={3}>
              <CTable columns={columns} data={data} pagination={false} />
              <p style={{ margin: "8px 0 0" }}>示例数据 · 单位：亿元</p>
            </CSection>
            <CSection title="经营摘要" size="sm" headingLevel={3}>
              <p style={{ margin: 0 }}>本季营收 16.77 亿元，毛利率 25.1%。</p>
            </CSection>
          </CSpace>
        </CTabPane>
        <CTabPane name="capital" title="筹码·资金">
          <CSection title="资金观察" size="sm" headingLevel={3}>
            本期机构持仓数据尚未披露。
          </CSection>
        </CTabPane>
        <CTabPane name="technical" title="技术">
          <CSection title="技术观察" size="sm" headingLevel={3}>
            暂无技术分析数据。
          </CSection>
        </CTabPane>
      </CTabs>
    </CCard>
  );
}
