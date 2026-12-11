import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CardNestedTabs() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCard title="项目进度" headingLevel={3}>
        <CTabs defaultValue="summary">
          <CTabs.TabPane name="summary" title="摘要">
            <CCard title="交付计划" headingLevel={4} variant="tonal">周五过目。</CCard>
          </CTabs.TabPane>
          <CTabs.TabPane name="details" title="详情">
            <CCard title="风险记录" headingLevel={4} variant="tonal">暂无未处理事项。</CCard>
          </CTabs.TabPane>
        </CTabs>
      </CCard>
    </CConfigProvider>
  );
}
