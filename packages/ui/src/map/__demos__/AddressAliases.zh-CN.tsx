import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const aliases = { longitude: "lng", latitude: "lat", address: "street" };
const scope: (keyof typeof aliases)[] = ["longitude", "latitude", "address"];
const initial = { lng: 0, lat: 51.5, street: "", order: "A-100" };

function lookup(longitude: number) {
  return { address: longitude === 0 ? "码头路 1 号" : "车站路 8 号", city: "伦敦" };
}

export default function AddressAliases() {
  const [value, setValue] = useState<Record<string, unknown>>(initial);

  return <CConfigProvider locale={cedarZhCN}>
    <CMapSelect aria-label="订单地址" value={value} onValueChange={setValue}
      valueKeyAlias={aliases} valueKeyScope={scope} geocoderHandler={lookup} />
    <button type="button" onClick={() => setValue({ ...initial, lng: 0.2 })}>使用北区仓坐标</button>
    <output>{String(value.order)} · {String(value.street ?? "")}</output>
  </CConfigProvider>;
}
