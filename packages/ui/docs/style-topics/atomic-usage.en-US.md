This page organizes `c-` prefixed atomic utilities by scenario. Layout, spacing, and sizing utilities are generated at build time by the UnoCSS or Tailwind preset rather than shipped inside the base UI stylesheet; see [Atomic CSS](doc:guide/style/atomic-css) for setup.

The demos below use local preview styles so you can inspect the layout behavior directly in the documentation site; in application code, write the `c-*` preset classes listed in each section.

## Basic examples

### Combined

| Scenario | Example Classes |
| --- | --- |
| Horizontal row | `c-flex c-items-center c-justify-between` |
| Vertical stack | `c-flex c-flex-col` |
| Flex wrap | `c-flex c-flex-wrap` |
| Gap | `c-gap-12` |

<demo src="atomic-combined"></demo>

## Spacing and responsive layout

### Spacing

`p` / `m` denote padding and margin, `x` / `y` target horizontal and vertical axes, and `t/r/b/l` target individual sides — for example `c-p-16`, `c-px-8`, and `c-mt-16`.

<demo src="atomic-spacing"></demo>

### Breakpoints

`sm:`, `md:`, `lg:`, and `xl:` apply utilities at their corresponding viewport minimum widths.

<demo src="atomic-breakpoints"></demo>

## Colors and typography

### Colors

Prefer semantic color utilities in application components rather than hard-coding brand hex values. See [Color](doc:guide/style/color) and [Style Utilities](doc:guide/style/utilities) for how built-in semantic utilities differ from preset utilities.

<demo src="atomic-colors"></demo>

<demo src="atomic-font-size"></demo>
