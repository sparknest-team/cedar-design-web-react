# Paper API

`Paper` renders a surface around its children and forwards remaining native `div` attributes.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `bordered` | `boolean` | `false` | Adds a border independently of the shadow. |
| `elevation` | `boolean \| number` | `false` | Shadow elevation level. `true` selects level 2; numeric levels round and clamp to `0`–`24`. |
| `width` | `number \| string` | `-` | Surface width. Accepts CSS lengths and expressions; nonnegative numbers and numeric strings are treated as pixels (`px`). Inline `style` can override this value. |
| `height` | `number \| string` | `-` | Surface height. Accepts CSS lengths and expressions; nonnegative numbers and numeric strings are treated as pixels (`px`). Inline `style` can override this value. |
| `radius` | `number \| string` | `-` | Border radius. Accepts CSS lengths and expressions; nonnegative numbers and numeric strings are treated as pixels (`px`). Inline `style` can override this value. |
| `round` | `boolean` | `false` | Sets a `50%` border radius so the surface is circular when width and height are equal. An explicit `radius` takes precedence. |
| `inline` | `boolean` | `false` | Switches the surface display to `inline-flex`. |
| `ripple` | `boolean` | `false` | Enables ripple interaction feedback on the surface without implying button semantics. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Supplies the surface content. Place a native button inside the surface when keyboard actions are needed. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `MouseEventHandler<HTMLDivElement>` | Receives the React mouse event when a click occurs on the rendered surface or its DOM descendants. |

### Ref

`ref` (`PaperInstance`) refers to the root `HTMLDivElement`.
