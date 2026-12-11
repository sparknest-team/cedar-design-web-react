## FilterForm API

Import `FilterForm`, `FilterFormProps`, `FilterFormInstance`, and field registration types from `@cedar-design/ui-react/filter-form`, and its stylesheet from `@cedar-design/ui-react/filter-form/style`.

Hiding a mounted `FilterForm` with React `Activity` cancels pending debounced change notifications, and field callbacks that arrive while the form is hidden leave the query draft unchanged.

### FilterForm Props

In addition to the props below, `FilterForm` forwards `FormProps` layout and field settings (excluding `model`, `onModelChange`, `defaultValue`, and `children`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `fields` | `FilterFormField[]` | `[]` | Field definitions referencing an editor component or a name registered in `fieldMap` (unregistered names are skipped). Setting `fields[].autoEmitChange` to `false` defers ordinary edits until blur. Hidden fields (`visible: false`) retain their values. |
| `fieldMap` | `FilterFormFieldMap` | `{}` | Registry mapping string component names to components or `{ component, defaultProps }` descriptors. |
| `value` | `Record<string, unknown>` | - | Controlled external filter model record. |
| `defaultValue` | `Record<string, unknown>` | `{}` | Initial uncontrolled filter model record. |
| `changeDebounce` | `number` | `500` | Debounce delay in milliseconds before `onChange` fires for ordinary edits; pressing `Enter` publishes immediately. |
| `cols` | `number \| ResponsiveValue` | - | Grid column count or responsive breakpoint object, resolved against the form’s owning document viewport. |
| `gridProps` | `GridProps` | - | Additional props forwarded to the underlying `Grid`. |
| `collapsible` | `boolean` | `true` | Enables the collapse/expand toggle action. |
| `collapsed` | `boolean` | - | Controlled collapsed state; passing a different `collapsed` value from the parent replaces local state. |
| `defaultCollapsed` | `boolean` | `true` | Initial uncontrolled collapsed state. |
| `rules` | `FormRules` | - | Field validation rules passed to the underlying `Form`. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `actions` | `ReactNode` | Custom action controls rendered in the filter bar suffix area. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(model: Record<string, unknown>) => void` | Receives immediate model edits on every field change. |
| `onChange` | `(model: Record<string, unknown>, field: string) => void` | Receives debounced field updates (or immediate updates on `Enter`, or blur updates when `autoEmitChange` is `false`) with the updated model and changed field path. |
| `onCollapsedChange` | `(collapsed: boolean) => void` | Fires immediately when the collapse toggle changes the collapsed state. |

### Ref

`ref` (`FilterFormInstance`) exposes a read-only `formRef` property (`FormInstance | null`) providing access to the underlying `FormInstance` and its validation/reset methods.
