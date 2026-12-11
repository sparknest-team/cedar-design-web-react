import { cedarZhCN } from "@cedar-design/ui-react/locale";

const address = { longitude: 121.55, latitude: 31.22, address: "上海浦东" };

export default function MapWithoutSdk() {
  return <CConfigProvider locale={cedarZhCN}>
    <CMap aria-label="已保存的位置" mapType="amaps" value={address} showMapTips={false}
      style={{ height: 220 }} />
  </CConfigProvider>;
}
