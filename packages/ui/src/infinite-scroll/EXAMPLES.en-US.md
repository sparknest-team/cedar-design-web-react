`InfiniteScroll` detects when scrolling approaches the bottom and drives pagination state via `status` and `onStatusChange`, leaving requests, data concatenation, and list layout to your application. Commonly paired with `List`.

## Basic examples

### Combine with List

`status` is the single pagination state. Reaching the threshold updates status to `loading` via `onStatusChange` before firing `onLoad`; update `status` to `idle`, `error`, or `finished` once the request settles.

<demo src="./__demos__/InfiniteScrollDemo.en-US.tsx"></demo>

## Content and presentation

### Load error

Set `status` to `error` when a request fails. Both the default error prompt and custom `error` content trigger `onRetry` without firing `onLoad`.

<demo src="./__demos__/InfiniteScrollRetry.en-US.tsx"></demo>

## Customization and slots

### Custom status

Customize footer states with `loading` and `finished`, and configure the trigger threshold with a numeric or CSS length `bottomOffset`.

<demo src="./__demos__/InfiniteScrollCustom.en-US.tsx"></demo>

## Lifecycle and edge cases

### Measurement binding lifecycle

Switch between two scroll targets and deactivate or reactivate the detector to compare load counts.

<demo src="./__demos__/InfiniteScrollBinding.en-US.tsx"></demo>
