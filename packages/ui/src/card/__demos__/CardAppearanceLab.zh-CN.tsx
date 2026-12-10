import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CardAppearanceLab() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 12 }}>
        <CCard title="默认" variant="default" elevation={2}>使用阴影区分层级。</CCard>
        <CCard title="轮廓" variant="outline">边框定义外沿。</CCard>
        <CCard title="色调" variant="tonal">色调强调正文区域。</CCard>
      </div>
    </CConfigProvider>
  );
}
