Provide a scrollable area with custom scrollbars. Native attributes, `style`, `className`, and `tabIndex` apply to the inner scrolling viewport, while `outerClass` and `outerStyle` style the outer container.

## Basic examples

### Basic usage

Tab to the viewport and scroll with the arrow or page keys.

<demo src="./__demos__/ScrollbarDemo.en-US.tsx"></demo>

## Appearance and states

### Type

Set `type` to change track presentation; `"track"` reserves visible track space along the outer edge of the viewport.

<demo src="./__demos__/ScrollbarType.en-US.tsx"></demo>

### Viewport and track

Native attributes, `style`, `className`, and `tabIndex` apply to the inner scrolling viewport, while `outerStyle` and `outerClass` apply to the outer container. When the outer wrapper is wider than the inner viewport, tracks stay anchored to the inner viewport and measure thumb proportions along that viewport length rather than stretching into outer whitespace. `track` reserves space outside the viewport while `embed` overlays the viewport edge; two-axis corners and dynamic axis changes remeasure while preserving content nodes and native scroll offsets. Track thickness reads `--c-scrollbar-track-size` and recalculates on theme updates.

```tsx
import { Scrollbar } from "@cedar-design/ui-react/scrollbar";

export function ViewportAndTrackExample() {
  return (
    <Scrollbar
      outerStyle={{ width: "100%" }}
      style={{ width: 300, maxWidth: "100%", height: 200, overflow: "auto" }}
      tabIndex={0}
      role="region"
      aria-label="Scrollable region"
    >
      <div style={{ width: 900, height: 600 }}>Content</div>
    </Scrollbar>
  );
}
```

## Lifecycle and edge cases

### Thumb Lifecycle

Deactivating the viewport, changing direction, or resizing thumb geometry during a drag ends the active gesture; non-primary pointer buttons do not start a drag, and clicking the track steps by one thumb length. Reactivating the viewport requires a fresh press to start dragging again.

<demo src="./__demos__/ScrollbarThumbLifecycle.en-US.tsx"></demo>

### Lifecycle

`scrollTo(0, 0)` and single-axis `0` are valid coordinates that synchronize thumb offsets back to the origin, and horizontal scrolling uses native browser `scrollLeft` coordinates. When a viewport is hidden via React `Activity` or unmounted, retained `ref` commands stay inert; showing the retained viewport again restores command execution on the same handle.

<demo src="./__demos__/ScrollbarLifecycle.en-US.tsx"></demo>
