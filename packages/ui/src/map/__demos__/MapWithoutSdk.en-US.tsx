import { cedarEnUS } from "@cedar-design/ui-react/locale";

const address = { longitude: 121.55, latitude: 31.22, address: "Pudong, Shanghai" };

export default function MapWithoutSdk() {
  return <CConfigProvider locale={cedarEnUS}>
    <CMap aria-label="Saved location" mapType="amaps" value={address} showMapTips={false}
      style={{ height: 220 }} />
  </CConfigProvider>;
}
