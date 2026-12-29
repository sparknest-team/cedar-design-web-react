This cheat sheet organizes daily `c-`-prefixed utility combinations by UI task. Layout, pixel spacing, sizing, corner radius, and truncation utilities are generated on demand at build time by `@cedar-design/preset-unocss-react` or `@cedar-design/preset-tailwindcss-react` (see [Atomic CSS Setup](doc:guide/style/atomic-css)); semantic colors and elevation shadows are also available directly in `@cedar-design/ui-react/style` (see [Utilities overview](doc:guide/style/utilities)).

## 1. Common Flex & Grid Layouts

| Layout pattern | Recommended utility combination |
| --- | --- |
| Card header with title and trailing actions | `c-flex c-items-center c-justify-between c-gap-12` |
| Vertical form or panel stack | `c-flex c-flex-col c-gap-16` |
| Wrapping tag or filter pill bar | `c-flex c-flex-wrap c-items-center c-gap-8` |
| Centered empty-state container | `c-flex c-flex-col c-items-center c-justify-center c-p-32` |
| Responsive 1 → 2 → 4 column card grid | `c-grid c-grid-cols-1 sm:c-grid-cols-2 lg:c-grid-cols-4 c-gap-16` |

## 2. Spacing & Sizing (`1 = 1px` Pixel Scale)

Both Cedar presets map integers `0` through `200` directly to pixels (`1 = 1px`) so class names match design specs directly:

| Category | Axis modifiers | Common examples |
| --- | --- | --- |
| Padding | `p` (all), `px` / `py` (inline / block), `pt / pr / pb / pl` | `c-p-16` (`16px`), `c-px-12 c-py-8` |
| Margin | `m`, `mx` / `my`, `mt / mr / mb / ml` | `c-m-0`, `c-mt-16`, `c-mx-auto` |
| Flex/Grid gap | `gap`, `gap-x`, `gap-y` | `c-gap-8`, `c-gap-x-16 c-gap-y-12` |
| Sizing & flex shrink | `w`, `h`, `min-w`, `max-w`, `flex-1`, `shrink-0` | `c-w-full`, `c-h-32`, `c-min-w-0 c-flex-1`, `c-shrink-0` |

## 3. Single-Line Truncation Inside Narrow Flex Rows

To truncate a long title with an ellipsis while keeping a trailing status label intact inside a `c-flex` row, **pair `c-truncate` with `c-min-w-0` on the shrinking flex child** (overriding Flexbox's default `min-width: auto`):

```tsx
export function CompactTaskRow() {
  return (
    <div className="c-flex c-items-center c-justify-between c-gap-12 c-rounded-md c-bg-surface-muted c-px-12 c-py-8">
      <span className="c-min-w-0 c-flex-1 c-truncate c-text-md c-content-primary">
        East Core Gateway Cluster TLS Certificate Rotation and Edge Health Inspection
      </span>
      <span className="c-shrink-0 c-text-xs c-content-secondary">In Progress</span>
    </div>
  );
}
```

| Overflow task | Classes |
| --- | --- |
| Single-line ellipsis | `c-truncate` (`overflow: hidden; text-overflow: ellipsis; white-space: nowrap`) |
| Multi-line clamp (e.g. 2 lines) | `c-line-clamp-2` (or use Cedar's `<Ellipsis lineClamp={2}>` component for built-in overflow Tooltips) |
| Wrap long URLs or hashes | `c-break-all` or `c-break-words` |

## 4. Borders, Archetype Radii & Interactive States

| Pattern | Utility combination |
| --- | --- |
| Standard semantic card surface | `c-rounded-card c-border c-border-solid c-border-border c-bg-surface c-p-16` |
| Custom floating panel surface | `c-rounded-popup c-border c-border-solid c-border-subtle c-surface-overlay c-elevation--8` |
| Hover & keyboard focus feedback | `c-cursor-pointer hover:c-bg-surface-muted focus-visible:c-outline-2` |
| Responsive visibility toggle | `c-hidden md:c-flex` (hidden below `992px`, flex container at `>=992px`) |
