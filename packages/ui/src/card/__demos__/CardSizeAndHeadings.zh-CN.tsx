import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CardSizeAndHeadings() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{ display: "grid", gap: 12 }}>
        <CCard headingLevel={3} size="sm" title="紧凑摘要">适合密集列表。</CCard>
        <CCard headingLevel={4} size="md" title="摘要详情">这里是摘要的下一级标题。</CCard>
        <CCard headingLevel={5} size="lg" title="补充说明">更宽松的留白。</CCard>
      </div>
    </CConfigProvider>
  );
}
