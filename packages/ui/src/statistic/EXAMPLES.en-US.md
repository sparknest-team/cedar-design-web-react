Present a numeric metric with optional formatting and animation.

## Basic examples

### Basic usage

Display a metric label with `title` and its value with `value` (supports `number`, `string`, or `Date`).

<demo src="./__demos__/StatisticDemo.en-US.tsx"></demo>

## Content and presentation

### Tabular Nums

Enable `tabularNums` so every digit occupies an equal width, preventing horizontal jitter when values update frequently or align vertically.

<demo src="./__demos__/StatisticTabular.en-US.tsx"></demo>

### Extra

Render supplementary notes below the value via `extra` (string or `ReactNode`).

<demo src="./__demos__/StatisticExtra.en-US.tsx"></demo>

### Animation

Enable numeric roll-up animation with `animation`, control playback with `start`, and configure the origin and duration via `valueFrom` and `animationDuration`. When `start` is `true`, enabling `animation` or changing the numeric target, `valueFrom`, or `animationDuration` replays from the configured origin, while formatting-only updates do not replay.

<demo src="./__demos__/animation.en-US.tsx"></demo>

### Statistic

Embed the standalone `CCountdown` component inside `CStatistic` children to display countdown timers with a metric title.

<demo src="../countdown/__demos__/CountdownStatistic.en-US.tsx"></demo>

## Customization and slots

### Prefix Suffix

Add units, currency symbols, or trend icons around the value using `prefix` and `suffix` (string or `ReactNode`).

<demo src="./__demos__/StatisticAffixes.en-US.tsx"></demo>

### Count To

When `value` is omitted, pass custom `children` such as `CCountTo` to render animated counters.

<demo src="./__demos__/StatisticCounter.en-US.tsx"></demo>
