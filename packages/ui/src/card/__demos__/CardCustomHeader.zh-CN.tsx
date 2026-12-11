import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CardCustomHeader() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCard header={<header style={{ paddingBlockEnd: 8 }}><h3 style={{ margin: 0 }}>俱乐部公告</h3>
          <small>本月更新</small></header>} variant="tonal">
        周六下午开放参观。
      </CCard>
    </CConfigProvider>
  );
}
