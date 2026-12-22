Display the time remaining until a target duration expires, with pause, reset, and millisecond precision. `time` is a duration in milliseconds; pass `deadline - Date.now()` to count down toward a specific timestamp.

Countdown refreshes business remaining time on animation frames rather than visual interpolation, unaffected by CSS duration or reduced-motion settings. Pausing freezes the remaining duration and synchronizes displayed and render-prop values without firing an extra `onChange`; if time expires right before pause, zero is shown and `onEnd` fires once upon resuming.

## Basic examples

### Basic usage

Start automatically and display the remaining hours, minutes, and seconds.

<demo src="./__demos__/CountdownBasic.en-US.tsx"></demo>

## Content and presentation

### Time format and custom content

Compare unit formats, milliseconds, and custom time fragments via `format` and the `children` render prop, independently of playback controls.

<demo src="./__demos__/CountdownFormats.en-US.tsx"></demo>

### Statistic

Embed `Countdown` as custom `children` inside `Statistic` when `value` is omitted.

<demo src="./__demos__/CountdownStatistic.en-US.tsx"></demo>

## Interaction and control

### Manual

Set `autoStart={false}` and control playback with ref methods `start`, `pause`, and `reset`. You can change `format` while paused; calling `reset` starts another countdown, and each round triggers `onEnd` once.

<demo src="./__demos__/CountdownDemo.en-US.tsx"></demo>
