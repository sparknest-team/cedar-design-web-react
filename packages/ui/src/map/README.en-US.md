# Map

Multi-vendor map picker components powered by `@sparknest/map-core`, supporting AMap, QQMap (2D), QQMap GL (WebGL `TMap`), Google Maps, and Baidu MapGL. Zero embedded secrets and zero hardcoded endpoints—keys, search loaders, and reverse geocoders are explicitly injected via `setPropsDefaults` or instance props.

## Global Defaults & Local Overrides

```tsx
import { Map, MapSelect, type MapProps, type MapSelectProps } from "@cedar-design/ui-react";

const mapDefaults = {
  vendor: "amap",
  apiKey: import.meta.env.VITE_AMAP_KEY,
  securityJsCode: import.meta.env.VITE_AMAP_SECURITY_CODE,
  search: (query, { signal, center }) => gisService.searchPlaces(query, { signal, center }),
  geocoder: (lng, lat, { signal }) => gisService.reverseGeocode(lng, lat, { signal }),
} satisfies MapProps;

Map.setPropsDefaults(mapDefaults);
MapSelect.setPropsDefaults({
  ...mapDefaults,
  showName: true,
} satisfies MapSelectProps);
```

```tsx
export function LocationFields({ location, onChange, googleKey, searchOverseasPlaces }: any) {
  return (
    <CSpace direction="column">
      <CMapSelect value={location} onChange={onChange} />
      <CMapSelect
        value={location}
        onChange={onChange}
        vendor="google"
        apiKey={googleKey}
        search={searchOverseasPlaces}
      />
    </CSpace>
  );
}
```

Instance props take precedence over `setPropsDefaults`. Without `apiKey`, components stay in local picker mode without external script loading or geolocation prompts; custom `search` and `geocoder` handlers still work offline.

- [Examples](./EXAMPLES.en-US.md)
- [API Reference](./API.en-US.md)
