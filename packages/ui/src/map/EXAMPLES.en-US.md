Display a map location with reverse geocoding and place search, supporting an explicit `sdk` map adapter and a safe fallback view when no SDK is configured.

## Basic examples

### Basic usage

Run without signing in or configuring API keys. Click the buttons to update the local position model; when no map SDK is available, the component renders a fallback state, disables search, and does not request geolocation permissions.

<demo src="./__demos__/MapBasic.en-US.tsx"></demo>

## Content and presentation

### Connect a map SDK

No vendor map runtime is bundled. Applications can provide an explicit `MapSdk` adapter through `sdk` containing `Map`, `LngLat`, `MapService`, and `SearchService`; a fallback is shown when no valid implementation is available. An explicit adapter takes precedence without overriding the browser's native `Map` and owns initialization, authorization, and resource cleanup.

<demo src="./__demos__/MapAuth.en-US.tsx"></demo>

## Data and options

### Google

Configure international maps with `mapType="google"` and `isInternational`; when no SDK is connected, the fallback presentation is preserved. Enabling `isInternational` sets the effective map type to `google` (otherwise `mapType`), which drives both SDK initialization and the default reverse geocoder unless overridden by `geocoderUrl`.

<demo src="./__demos__/InternationalMap.en-US.tsx"></demo>
