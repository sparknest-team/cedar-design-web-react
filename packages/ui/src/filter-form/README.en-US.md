# FilterForm

Import `FilterForm` from `@cedar-design/ui-react/filter-form` and its stylesheet from the `/style` subpath. A field accepts a React component or a name registered in `fieldMap`. A registration may provide `{ component, defaultProps }`. Field props override registration defaults. Editors receive `value` and call `onChange(nextValue)`. Field paths support nested objects and bracket indices. Setting `visible: false` hides the editor and retains its model value.

| Prop | Behavior |
| --- | --- |
| `value`, `defaultValue` | Supply an external model or initialize the internal model. Every field edit calls `onValueChange(model)`. |
| `onChange(model, field)` | Runs 500 ms after the latest edit by default. Enter publishes immediately and cancels the pending notification. |
| `changeDebounce` | Delay in milliseconds. Use 0 to publish immediately. |
| `fields[].autoEmitChange` | When false, blur schedules a notification and Enter publishes immediately. |
| `collapsed`, `defaultCollapsed`, `onCollapsedChange` | Control expansion. The default is collapsed. Hidden fields retain their values. |
| `collapsible`, `cols`, `gridProps` | Configure the expansion control, responsive columns and underlying Grid. |
| `actions` | Supply search, reset or other actions. Update the external model to reset filters. |
| `rules`, `ref.current.formRef` | Pass Form validation rules and access the underlying form. Its resetFields method resets the internal fields. |

The Project filters example on the documentation page can be copied into a React project with the library installed.

## Complete examples

- [Project filters](__demos__/FilterFormDemo.en-US.tsx)

Use `FilterFormEmits` for value, field change and collapse callbacks, and `FilterFormSlots` for the actions area.
