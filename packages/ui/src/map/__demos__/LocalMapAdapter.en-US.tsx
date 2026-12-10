import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { MapSdk, MapSdkLngLat, MapSdkMapOptions, MapSdkSearchCompletion, MapSdkSearchOptions } from "@cedar-design/ui-react/map";

const places = [
  { name: "Main depot", address: "1 Dock Road", longitude: 0, latitude: 51.5 },
  { name: "North depot", address: "8 Station Road", longitude: 0.2, latitude: 51.6 },
];

class Position implements MapSdkLngLat {
  constructor(private longitude: number, private latitude: number) {}
  getLng() { return this.longitude; }
  getLat() { return this.latitude; }
}

function createLocalSdk(): MapSdk {
  let mapType: Parameters<MapSdk["MapService"]["init"]>[0] = "amaps";
  class LocalMap {
    private center: MapSdkLngLat;
    private label: HTMLElement;
    constructor({ container, center }: MapSdkMapOptions) {
      if (typeof container === "string") throw new Error("Expected a map element");
      this.center = center;
      this.label = container.ownerDocument.createElement("p");
      this.label.style.margin = "0";
      this.label.style.padding = "4rem 1rem 0";
      container.append(this.label);
      this.setCenter(center);
    }
    setCenter(center: MapSdkLngLat) {
      this.center = center;
      this.label.textContent = `Map type: ${mapType} · Center: ${center.getLng()}, ${center.getLat()}`;
    }
    getCenter() { return this.center; }
    on() {}
    destroy() { this.label.remove(); }
  }
  class LocalSearch {
    constructor(private options: MapSdkSearchOptions) {}
    geocoder(longitude: number, latitude: number) {
      const match = places.find(place => place.longitude === longitude && place.latitude === latitude);
      return { address: match?.address ?? this.options.geocoderUrl };
    }
    search(query: string, complete: MapSdkSearchCompletion) {
      const list = places.filter(place => place.name.toLowerCase().includes(query.trim().toLowerCase()));
      complete({ list }, "success");
    }
  }
  return { LngLat: Position, Map: LocalMap, SearchService: LocalSearch, MapService: {
    init(type) { mapType = type; },
  } };
}

export default function LocalMapAdapter() {
  const [sdk] = useState(createLocalSdk);
  const [international, setInternational] = useState(false);
  const [value, setValue] = useState<Record<string, unknown>>(places[0]);

  return <CConfigProvider locale={cedarEnUS}>
    <label><input type="checkbox" checked={international}
      onChange={event => setInternational(event.currentTarget.checked)} /> International map type</label>
    <CMap sdk={sdk} mapType="amaps" isInternational={international} value={value} onValueChange={setValue}
      showName showMapTips={false} style={{ height: 230 }} />
    <output>{String(value.name ?? "")} · {String(value.address ?? "")}</output>
  </CConfigProvider>;
}
