# Scrollbar

Native attributes, `style`, `className`, and `tabIndex` apply to the inner viewport. Use `outerClass` and `outerStyle` for the frame. The rails follow the viewport. Choose `track` to reserve space outside the viewport or use the default `embed` to align them with the viewport edges.

Click a rail to move one thumb length. A drag ends on pointer release, window blur, or a change to the thumb geometry. The `onScroll` handler receives the native scroll event. Provide `tabIndex={0}` and an accessible name to support native keyboard scrolling.

The ref exposes `containerRef`, `scrollTo`, `scrollTop`, and `scrollLeft`. Zero is a valid coordinate. RTL horizontal coordinates follow the browser and can be negative in Chromium. Scroll options are forwarded to the native scrolling method.
