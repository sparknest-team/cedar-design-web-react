Provide a scrollable area with custom scrollbars. Native attributes, `style`, `className`, and `tabIndex` apply to the inner scrolling viewport, while `outerClass` and `outerStyle` style the outer container.

## Basic examples

### Basic usage

Tab to the viewport and scroll with the arrow or page keys.

<demo src="./__demos__/ScrollbarDemo.en-US.tsx"></demo>

## Appearance and states

### Type

Set `type` to change track presentation; `"track"` reserves visible track space along the outer edge of the viewport.

<demo src="./__demos__/ScrollbarType.en-US.tsx"></demo>

### Viewport and tracks

Native attributes, `style`, `className`, and `tabIndex` apply to the inner scrolling viewport, while `outerStyle` and `outerClass` apply to the outer wrapper. Even when the outer wrapper is wider than the viewport, tracks align with the inner viewport and compute thumb ratios from its dimensions without stretching into outer whitespace. `"track"` reserves space outside the viewport, whereas `"embed"` overlays the viewport edge; dynamic axis changes remeasure while preserving content nodes and native scroll offsets. Track thickness reads the computed `--c-scrollbar-track-size` value and recalculates when themes change.

```tsx
<CScrollbar
  outerStyle={{ width: "100%" }}
  style={{ width: 300, maxWidth: "100%", height: 200, overflow: "auto" }}
  tabIndex={0}
  role="region"
  aria-label="Scrollable example"
>
  <div style={{ width: 900, height: 600 }}>Content</div>
</CScrollbar>
```

## Lifecycle and edge cases

### Thumb Lifecycle

Deactivating the viewport, changing direction, or resizing thumb geometry during a drag ends the active gesture; non-primary pointer buttons do not start a drag, and clicking the track steps by one thumb length. Reactivating the viewport requires a fresh press to start dragging again.

<demo src="./__demos__/ScrollbarThumbLifecycle.en-US.tsx"></demo>

### Lifecycle

`scrollTo(0, 0)` and single-axis `0` are valid coordinates that synchronize thumb offsets back to the origin, and horizontal scrolling uses native browser `scrollLeft` coordinates. When a viewport is hidden via React `Activity` or unmounted, retained `ref` commands stay inert; showing the retained viewport again restores command execution on the same handle.

<demo src="./__demos__/ScrollbarLifecycle.en-US.tsx"></demo>
