## API

Import `FilterForm`, `FilterFormProps`, `FilterFormInstance`, and field registration types from `@cedar-design/ui-react/filter-form`, and its stylesheet from `@cedar-design/ui-react/filter-form/style`.

Hiding a mounted `FilterForm` with React `Activity` cancels pending debounced change notifications, and field callbacks that arrive while the form is hidden leave the query draft unchanged.

### FilterForm Props

In addition to the props below, `FilterForm` forwards `FormProps` layout and field settings (excluding `model`, `onModelChange`, `defaultValue`, and `children`).

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `fields` | Field definitions referencing an editor component or a name registered in `fieldMap` (unregistered names are skipped). Setting `fields[].autoEmitChange` to `false` defers ordinary edits until blur. Hidden fields (`visible: false`) retain their values. | `FilterFormField[]` | `[]` |
| `fieldMap` | Registry mapping string component names to components or `{ component, defaultProps }` descriptors. | `FilterFormFieldMap` | `{}` |
| `value` | Controlled external filter model record. | `Record<string, unknown>` | - |
| `defaultValue` | Initial uncontrolled filter model record. | `Record<string, unknown>` | `{}` |
| `changeDebounce` | Debounce delay in milliseconds before `onChange` fires for ordinary edits; pressing `Enter` publishes immediately. | `number` | `500` |
| `cols` | Grid column count or responsive breakpoint object, resolved against the form’s owning document viewport. | `number \| ResponsiveValue` | - |
| `gridProps` | Additional props forwarded to the underlying `Grid`. | `GridProps` | - |
| `collapsible` | Enables the collapse/expand toggle action. | `boolean` | `true` |
| `collapsed` | Controlled collapsed state; passing a different `collapsed` value from the parent replaces local state. | `boolean` | - |
| `defaultCollapsed` | Initial uncontrolled collapsed state. | `boolean` | `true` |
| `rules` | Field validation rules passed to the underlying `Form`. | `FormRules` | - |

### FilterForm Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `actions` | `ReactNode` | Custom action controls rendered in the filter bar suffix area. |

### FilterForm Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(model: Record<string, unknown>) => void` | Receives immediate model edits on every field change. |
| `onChange` | `(model: Record<string, unknown>, field: string) => void` | Receives debounced field updates (or immediate updates on `Enter`, or blur updates when `autoEmitChange` is `false`) with the updated model and changed field path. |
| `onCollapsedChange` | `(collapsed: boolean) => void` | Fires immediately when the collapse toggle changes the collapsed state. |

### FilterForm Methods

`ref` (`FilterFormInstance`) exposes a read-only `formRef` property (`FormInstance | null`) providing access to the underlying `FormInstance` and its validation/reset methods.

## Types

```ts
import {
  FilterForm,
  type FilterFormEmits,
  type FilterFormExpose,
  type FilterFormField,
  type FilterFormFieldMap,
  type FilterFormFieldRegistration,
  type FilterFormInstance,
  type FilterFormProps,
  type FilterFormSlots,
} from '@cedar-design/ui-react'
```

```ts
export type FilterFormFieldMap = Record<string,Control|FilterFormFieldRegistration>
```

## CSS Variables

Override `--c-filter-form-action-offset` on the FilterForm root for multi-column action alignment. Single-column stacked layout adds no top offset.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                             | Default / condition                                                                  | Affected styles |
| ------------------------------------ | ------------------------------------------------------------------------------------ | --------------- |
| `--c-filter-form-action-offset`      | `calc(1em * var(--c-form-line-height) + var(--c-form-vertical-label-margin-bottom))` | `padding-top`   |
| `--c-filter-form-actions-gap`        | `var(--c-sys-space-5)`                                                               | `gap`           |
| `--c-filter-form-item-margin-bottom` | `0px`                                                                                | `margin-bottom` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-filter-form-actions-gap: var(--c-sys-space-5);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
