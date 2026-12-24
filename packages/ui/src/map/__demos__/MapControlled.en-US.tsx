import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function MapControlled() {
  const [location, setLocation] = useState<Record<string, unknown>>({
    longitude: 116.397,
    latitude: 39.908,
    address: "Beijing example location",
  });

  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" style={{ width: "100%" }}>
        <CMap
          value={location}
          onValueChange={setLocation}
          mapType="amaps"
          style={{ height: 300 }}
        />
        <p role="status" style={{ margin: 0 }}>
          {String(location.address ?? "")} ({String(location.longitude ?? "")},{" "}
          {String(location.latitude ?? "")})
        </p>
      </CSpace>
    </CConfigProvider>
  );
}
