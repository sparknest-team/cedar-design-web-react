After importing `@cedar-design/ui-react/style`, use the 25-step Material-inspired elevation utility classes `c-elevation--0` through `c-elevation--24` to express surface depth across cards, toolbars, and floating overlays (mirroring `mp-elevation--0` … `mp-elevation--24` in Maple).

## Recommended Elevation Tiers & Surface Pairing

Each elevation step composites umbra, penumbra, and ambient shadow layers. In dark mode, pair elevation shadows with progressive semantic surface classes (`c-surface-default` → `c-surface-raised` → `c-surface-elevated` → `c-surface-overlay`) so elevated containers remain visually distinct against dark backgrounds:

| Level | Classes | Typical usage |
| --- | --- | --- |
| `0` | `c-elevation--0` | Flat canvas regions, bordered (`outline`) cards, or resetting inherited shadows |
| `1 – 2` | `c-elevation--1`, `c-elevation--2` | Hoverable cards, default `Paper(elevation)` containers, and compact toolbars |
| `4 – 6` | `c-elevation--4`, `c-elevation--6` | Sticky headers, floating action bars, and actively dragged list items |
| `8 – 12` | `c-elevation--8`, `c-elevation--12` | Dropdown menus, Popover panels, and date/time picker popups |
| `16 – 24` | `c-elevation--16` … `c-elevation--24` | Drawers, modal Dialogs, and top-level notification overlays |

::: tip Visual shadow vs. stacking order (z-index)
`c-elevation--*` sets `box-shadow` only and never modifies `position` or `z-index`. DOM stacking order continues to follow document flow, `--c-sys-layer-*` tokens, and `Context.zIndex`. Components such as `Paper`, `Button`, and `Alert` also accept an `elevation` prop (`boolean | number`) that applies the matching prefixed elevation class automatically.
:::
