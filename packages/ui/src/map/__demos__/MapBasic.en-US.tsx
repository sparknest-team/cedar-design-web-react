import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const beijing = {
  longitude: 116.397,
  latitude: 39.908,
  address: "Beijing example location",
};

const shanghai = {
  longitude: 121.4737,
  latitude: 31.2304,
  address: "Shanghai example location",
};

export default function MapBasic() {
  const [location, setLocation] = useState<Record<string, unknown>>(beijing);

  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" style={{ width: "100%" }}>
        <p style={{ margin: 0 }}>
          When no map SDK is connected, a fallback view is shown without requesting location permission or making network
          requests. Buttons update a local position model.
        </p>
        <CSpace wrap>
          <CButton onClick={() => setLocation(shanghai)}>Use Shanghai example location</CButton>
          <CButton onClick={() => setLocation(beijing)}>Reset position</CButton>
        </CSpace>
        <p role="status" style={{ margin: 0 }}>
          Current location: {String(location.address ?? "")} ({String(location.longitude ?? "")},{" "}
          {String(location.latitude ?? "")})
        </p>
        <CMap
          value={location}
          onValueChange={setLocation}
          mapType="amaps"
          style={{ height: 300 }}
        />
      </CSpace>
    </CConfigProvider>
  );
}
