import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const initialLocation = {
  longitude: -0.1276,
  latitude: 51.5072,
  address: "London sample location",
};

export default function InternationalMap() {
  const [location, setLocation] =
    useState<Record<string, unknown>>(initialLocation);

  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" style={{ width: "100%" }}>
        <p style={{ margin: 0 }}>
          Use isInternational with mapType=&quot;google&quot; for international
          maps. When no SDK is configured, a fallback view is shown; connect
          your own adapter and map service without storing keys or tokens in the
          demo.
        </p>
        <CMap
          aria-label="International map example"
          value={location}
          onValueChange={setLocation}
          mapType="google"
          isInternational
          style={{ height: 300 }}
        />
        <p role="status" style={{ margin: 0 }}>
          {String(location.address ?? "")}
        </p>
      </CSpace>
    </CConfigProvider>
  );
}
