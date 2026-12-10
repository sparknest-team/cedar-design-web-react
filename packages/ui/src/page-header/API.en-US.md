## PageHeader API

Import `PageHeader` from `@cedar-design/ui-react/page-header` and its stylesheet from `@cedar-design/ui-react/page-header/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showBack` | `boolean` | `false` | Whether to show a native back button. |
| `backButtonAriaLabel` | `string` | `-` | Accessible name (`aria-label`) for the back button; falls back to the localized "Back" label when omitted. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Main heading content. Pass a heading element of the appropriate level when the page needs a document heading. |
| `subtitle` | `ReactNode` | Subtitle content next to the title. |
| `avatar` | `ReactNode` | Leading avatar or visual element before the title. |
| `extra` | `ReactNode` | Right-side actions in the main header row. |
| `back` | `ReactNode` | Custom icon inside the back button when `showBack` is enabled. |
| `header` | `ReactNode` | Top row above the main heading, such as breadcrumb navigation. |
| `children` | `ReactNode` | Additional body content rendered below the heading. |
| `footer` | `ReactNode` | Footer content and actions rendered at the bottom of the page header. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onBack` | `MouseEventHandler<HTMLButtonElement>` | Called when the back button is activated; receives the activation event and lets the caller decide where to navigate. |

### Ref

`ref` (`PageHeaderInstance`) points to the outer page-header wrapper `HTMLDivElement`.
