Paper is a low-level surface providing background, border radius, optional border, and elevation. It has no `variant`, `status`, structural header/body props, or default padding; use Card for structured cards, or `div` / Space for layout alone.

Suitable for custom panels, form sections, sidebar backdrops, and popup surfaces. Paper does not manage popup positioning, focus, or button semantics; use semantic controls such as Button for interactive actions.

## Basic examples

### Examples

Compare default, bordered, elevated, and round surfaces. Built-in transitions respect `prefers-reduced-motion: reduce`, preserving content and state feedback while disabling decorative motion; custom animations remain managed by the caller.

<demo src="./__demos__/PaperBasic.en-US.tsx"></demo>

## Interaction and control

### Live properties

Border and elevation toggle independently; an explicit `radius` overrides `round`, and clearing it restores the round shape. Paper does not add button semantics, so the inner `CButton` provides interactive semantics while its click bubbles to `onClick` on Paper.

<demo src="./__demos__/PaperLive.en-US.tsx"></demo>
