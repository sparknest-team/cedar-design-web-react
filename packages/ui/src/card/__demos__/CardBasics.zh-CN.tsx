import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CardBasics() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCard title="配送信息" subtitle="本周五送达" headingLevel={3}>
        前台会在送达时通知你。
      </CCard>
    </CConfigProvider>
  );
}
