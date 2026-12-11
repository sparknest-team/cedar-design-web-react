## Steps API

Import `Steps` and `Step` (also available as `Steps.Step`) from `@cedar-design/ui-react/steps` and its stylesheet from `@cedar-design/ui-react/steps/style`.

### Steps Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `number` | - | Controlled active step index, starting at `1`. |
| `defaultValue` | `number` | `1` | Initial uncontrolled active step index, starting at `1`. |
| `changeable` | `boolean` | `false` | Enables interactive step selection. Arrow keys move focus among enabled steps, `Home` and `End` jump to the first and last enabled steps, and `Enter` or `Space` selects the focused step. |
| `type` | `'default' \| 'arrow' \| 'dot' \| 'navigation'` | `'default'` | Visual style of the steps bar. `'arrow'` and `'navigation'` always remain horizontal. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout axis (`'arrow'` and `'navigation'` stay horizontal regardless of `'vertical'`). |
| `contentPlacement` | `'right' \| 'bottom'` | `'right'` | Placement of step titles and descriptions relative to the indicator node. |
| `size` | `'sm' \| 'md'` | `'md'` | Density of the steps bar. |
| `status` | `'wait' \| 'process' \| 'finish' \| 'error'` | `'process'` | Status of the current step; preceding and following steps derive `'finish'` and `'wait'` automatically unless overridden on `Steps.Step`. |
| `showLine` | `boolean` | `true` | Whether to render connector lines between steps. |

### Steps Render Props

Renderer functions receive `StepScope`: `{ index: number; status: StepStatus; active: boolean; disabled: boolean }`.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `finishIcon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Custom default icon for steps in the `'finish'` state. |
| `errorIcon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Custom default icon for steps in the `'error'` state. |
| `children` | `ReactNode` | `Steps.Step` (or `Step`) elements (`Fragment` wrappers are flattened automatically). |

### Steps Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(current: number) => void` | Fired when an enabled step is activated, receiving the next 1-based step index. |
| `onChange` | `(current: number, previous: number, event: Event) => void` | Fired after `onValueChange`, receiving the next step index, previous step index, and native `Event`. |

### Steps Ref

`ref` (`StepsInstance`) points to the root `HTMLDivElement` element.

### Steps.Step Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `'wait' \| 'process' \| 'finish' \| 'error'` | - | Overrides the derived step status for this individual step. |
| `disabled` | `boolean` | `false` | Disables selection and roving keyboard focus for this step. |

### Steps.Step Render Props

Each `Steps.Step` render prop accepts a static `ReactNode` or a renderer function receiving `StepScope` (`{ index: number; status: StepStatus; active: boolean; disabled: boolean }`).

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Step title content, taking precedence over `children`. |
| `description` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Step description content. |
| `icon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Custom step icon content (not rendered when `Steps` `type` is `'arrow'` or `'dot'`). |
| `node` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Custom indicator node content replacing the default icon container (not rendered when `Steps` `type` is `'arrow'`). |
| `children` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Fallback title content used when `title` is not provided. |

### Steps.Step Ref

`ref` (`StepInstance` / `StepsStepInstance`) points to the step item `HTMLDivElement` element.
