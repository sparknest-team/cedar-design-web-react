## Basic examples

### Saved location

Show a saved address when a map SDK is unavailable.

<demo src="./__demos__/MapWithoutSdk.en-US.tsx"></demo>

## Content and presentation

### Connect a map SDK

This example implements a local adapter with two places. Search for “depot” and select a result. Toggle International map type to reinitialize the SDK with `google` instead of `amaps`. The effective type also sets the default geocoder endpoint, which `geocoderUrl` can override.

The sample runs offline. A production adapter supplies its own vendor runtime, authorization and cleanup.

<demo src="./__demos__/LocalMapAdapter.en-US.tsx"></demo>

## Data and options

### Address aliases

The picker uses `lng`, `lat` and `street` in an order record. Try the other depot coordinates and watch the stored address update while the order number stays the same. The local reverse geocoder uses zero as a valid longitude.

<demo src="./__demos__/AddressAliases.en-US.tsx"></demo>

### Controlled MapSelect

Clear the selected address or restore the initial record.

<demo src="./__demos__/MapDemo.en-US.tsx"></demo>
