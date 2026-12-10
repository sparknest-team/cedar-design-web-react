import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CardHoverable() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCard hoverable style={{ width: "100%", maxWidth: 360 }} title="本周任务" subtitle="待复核">
        复核配送地址和交付时间。
      </CCard>
    </CConfigProvider>
  );
}
