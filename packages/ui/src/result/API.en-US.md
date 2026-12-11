## Result API

Import `Result`, `ResultProps`, `ResultStatus`, and `ResultInstance` from `@cedar-design/ui-react/result`. The stylesheet is `@cedar-design/ui-react/result/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `'info' \| 'success' \| 'warning' \| 'danger' \| 'question' \| 'empty' \| '403' \| '404' \| '500'` | `'info'` | Result status controlling the built-in graphic and semantic styling |
| `imageSize` | `number \| string` | `-` | Built-in graphic size; numeric values (or integer strings) are normalized to pixels (`px`) and passed to an `icon` renderer |
| `animation` | `boolean` | `true` | Enables animation on built-in graphics |

### Render Props

Built-in graphics are decorative (`aria-hidden="true"`). When a custom `icon` is supplied, the container is not hidden from assistive technologies and the application supplies any accessible name.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Primary result title |
| `subtitle` | `ReactNode` | Secondary description content |
| `icon` | `ReactNode \| ((props: { size?: string }) => ReactNode)` | Custom icon node or renderer receiving the normalized `{ size }` |
| `extra` | `ReactNode` | Action area content |
| `children` | `ReactNode` | Body content area |

### Ref

`ref` (`ResultInstance`) points to the root `HTMLDivElement`.
