Add pointer, touch, or keyboard ripple feedback to an interactive element using the `Ripple` render-prop component or the `useRippleRef` hook.

## Basic examples

### Basic usage

Supports touch, primary mouse button, and host `Enter` / `Space` activation. Pointer ripples expand from the press position and fade on release or window blur while ignoring non-primary clicks and synthetic compatibility mouse events; keyboard ripples expand from the center on native button hosts. Configure color, disabled state, and transition timing via `color`, `disabled`, or `--c-ripple-*` CSS variables.

<demo src="./__demos__/RippleDemo.en-US.tsx"></demo>
