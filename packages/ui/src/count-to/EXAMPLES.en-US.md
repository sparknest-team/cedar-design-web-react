Animate a number from a starting value to a target value.

## Basic examples

### Basic usage

Animate a count from `from` (default `0`) to `to`.

<demo src="./__demos__/CountToBasic.en-US.tsx"></demo>

## Content and presentation

### Precision, duration and easing

Compare final `precision` and the effect of `duration` and `timingFunction` easing on number transitions. Manual playback remains separate.

<demo src="./__demos__/CountToSettings.en-US.tsx"></demo>

## Customization and slots

### Custom

Use the `children` render prop `({ value }) => ReactNode` to format and style the displayed value.

<demo src="./__demos__/CountToCustom.en-US.tsx"></demo>

## Interaction and control

### Manual

Set `autoStart={false}` and start, pause, resume, or reset playback through the component ref methods.

<demo src="./__demos__/CountToDemo.en-US.tsx"></demo>

## Numeric and animation boundaries

### Scientific notation and decimal floor

`precision` is an integer from -292 to 292. Fractional and nonfinite precision falls back to `0`; out-of-range integers are clamped, and unsupported inputs produce a development prop warning. String precision keeps `parseFloat` conversion. Negative precision rounds at tens, hundreds, and larger decimal places. The result is a `number` rounded toward negative infinity without trailing-zero padding and may use scientific notation. Changing `precision` only reformats the current value. IEEE-754 representability still applies; animation values are not decimal accounting values.

<demo src="./__demos__/CountToFloor.en-US.tsx"></demo>

### Zero duration and replay

`duration` is a finite nonnegative number of milliseconds. Zero reaches the target on the next frame. Negative, `NaN`, and infinite values produce development prop diagnostics and safely behave as zero without continuing to request animation frames. Pausing or unmounting before that frame cancels completion. String durations retain `parseFloat` conversion. `reset` reads `autoStart` again, and `onEnd` remains a synchronous notification callback whose return value is not awaited.

<demo src="./__demos__/CountToZero.en-US.tsx"></demo>

### Change easing and replay

Changing `timingFunction` affects the next `reset`, including resets caused by `from`, `to`, or `duration` changes, without restarting the current animation. `pause` / `start` resumes the existing curve; `reset` creates a fresh playback using the latest function. Clearing the function restores linear easing. A curve may reach the target early, but `onEnd` still reports completion of the configured duration.

<demo src="./__demos__/CountToEasing.en-US.tsx"></demo>
