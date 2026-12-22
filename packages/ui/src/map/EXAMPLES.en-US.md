Display a map location with reverse geocoding and place search, supporting an explicit `sdk` map adapter and a safe fallback view when no SDK is configured.

## Basic examples

### Basic usage

Run without signing in or configuring API keys. When no map SDK is available, the component renders a fallback state, disables search, and does not request geolocation permissions.

<demo src="./__demos__/MapWithoutSdk.en-US.tsx"></demo>

## Content and presentation

### Connect a map SDK

Provide an explicit `MapSdk` adapter through `sdk` containing `Map`, `LngLat`, `MapService`, and `SearchService` without overriding the browser's native `Map`. This offline example implements a local adapter with two places: search for “depot” and select a result to update the address, or toggle International map type to reinitialize the SDK with `google` instead of `amaps`. In production, the application owns vendor runtime loading, authorization, and cleanup.

<demo src="./__demos__/LocalMapAdapter.en-US.tsx"></demo>

## Data and options

### Google

Configure international maps with `mapType="google"` and `isInternational`; when no SDK is connected, the fallback presentation is preserved. Enabling `isInternational` sets the effective map type to `google` (otherwise `mapType`), which drives both SDK initialization and the default reverse geocoder unless overridden by `geocoderUrl`.

<demo src="./__demos__/InternationalMap.en-US.tsx"></demo>
