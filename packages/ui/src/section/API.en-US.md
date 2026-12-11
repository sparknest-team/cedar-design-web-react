## Section API

Import `Section`, `SectionProps`, and `SectionInstance` from `@cedar-design/ui-react/section` and its stylesheet from `@cedar-design/ui-react/section/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | - | Identifier for the root element. Generated automatically when omitted and used to connect the heading (`aria-labelledby`) and description (`aria-describedby`) to the section's accessible name and description. |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `4` | Heading level from `1` to `6`, rendering `h1` through `h6`. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Section size. |
| `variant` | `'heading-line' \| 'plain' \| 'tonal' \| 'outline'` | `'heading-line'` | Visual variant of the section. |
| `status` | `'default' \| 'info' \| 'success' \| 'warning' \| 'danger'` | - | Semantic status of the section. |
| `showMarker` | `boolean` | `false` | Whether to display a visual marker. |
| `markerPlacement` | `'title' \| 'section'` | `'title'` | Marker placement, either beside the title (`'title'`) or along the section (`'section'`). |

Inside an inline `Form`, the section body keeps the inline field layout.

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Heading content. Connected to the root element via `aria-labelledby` as its accessible name when present. |
| `description` | `ReactNode` | Description content. Connected to the root element via `aria-describedby` as its accessible description when present. |
| `extra` | `ReactNode` | Optional actions or supplementary content in the heading area. |
| `children` | `ReactNode` | Body content of the section. |

### Ref

`ref` (`SectionInstance`) points to the native `<section>` (`HTMLElement`) root element.
