import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const aliases = { longitude: "lng", latitude: "lat", address: "street" };
const scope: (keyof typeof aliases)[] = ["longitude", "latitude", "address"];
const initial = { lng: 0, lat: 51.5, street: "", order: "A-100" };

function lookup(longitude: number) {
  return { address: longitude === 0 ? "1 Dock Road" : "8 Station Road", city: "London" };
}

export default function AddressAliases() {
  const [value, setValue] = useState<Record<string, unknown>>(initial);

  return <CConfigProvider locale={cedarEnUS}>
    <CMapSelect aria-label="Order address" value={value} onValueChange={setValue}
      valueKeyAlias={aliases} valueKeyScope={scope} geocoderHandler={lookup} />
    <button type="button" onClick={() => setValue({ ...initial, lng: 0.2 })}>Use North depot coordinates</button>
    <output>{String(value.order)} · {String(value.street ?? "")}</output>
  </CConfigProvider>;
}
