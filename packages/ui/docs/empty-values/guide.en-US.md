## Choose the prop for your task

| Task | Prop | Scenario below |
| --- | --- | --- |
| Emit `null`, `-1`, or another supported value when clicking clear | `emptyValue` | Clear icon vs. manual deletion |
| Treat backend sentinel `-1` as unselected and missing for `required` | `emptyValues` | Sentinel markers and required validation |
| Keep an empty string `""` as a valid "All" option | Exclude `""` from `emptyValues` | Valid empty-string option |
| Render `"-"` or `"No data"` for empty fields in `readPretty` mode | `emptyText` | Reading placeholders and inheritance |

Each prop has a single responsibility: `emptyValue` defines clear-action output, `emptyValues` defines empty identity for display and required checks, and `emptyText` defines read-pretty fallback copy. None of them mutates your state model or alters controlled ownership (see [Controlled and uncontrolled](doc:guide/controlled-uncontrolled)).

## Learn by scenario

### Clear icon vs. manual deletion

Clicking the clear icon emits `null`; restoring the initial text and deleting all characters with Backspace emits `""`. The JSON readout below quotes strings so both model states are distinct.

<demo src="../src/input/__demos__/empty-value.en-US.tsx"></demo>

Typing and Backspace deletion are ordinary input events and do not invoke `emptyValue`. Likewise, `Form` reset restores recorded initial values rather than running a clear action. See [Input](doc:components/input) for details.

### Valid empty-string option

When the "All" option uses `value: ""`, selecting it should remain a valid active selection. Set `emptyValues={[null, undefined]}` to exclude `""` from empty recognition while independently configuring `emptyValue={null}` for the clear button.

<demo src="../src/select/__demos__/SelectEmptyValues.en-US.tsx"></demo>

`Select` preserves valid empty-string options by default; explicit `emptyValues` aligns field display and `Form` `required` validation under the same rule. Clearing the filter search box only updates the query text without removing the current selection. See [Select](doc:components/select).

### Sentinel markers and valid `0`

When an API represents missing numeric data with `-1`, include `-1` in `emptyValues` and pair it with `emptyValue={-1}` if clearing should also emit `-1`. The input renders blank while the underlying model stays `-1`; setting `0` displays a valid `0`, and clearing returns to `-1`.

<demo src="../src/input-number/__demos__/EmptyMarkers.en-US.tsx"></demo>

Both `0` and `false` are valid values by default—never classify emptiness with `!value`. Manual empty commits on `InputNumber` follow numeric parsing rules and may emit `undefined`. See [InputNumber](doc:components/input-number).

### Sentinel markers and required validation

Here `Form` provides `emptyValues={[null, undefined, -1]}` to descendant fields while `Select` sets `emptyValue={-1}`. Validate the initial sentinel state, choose a department and re-validate, then clear and confirm `required` catches `-1` again.

<demo src="../src/form/__demos__/FormEmptyValuesValidation.en-US.tsx"></demo>

`emptyValue={-1}` alone does not classify `-1` as empty, and `emptyValues` alone does not alter clear output. `required` runs on explicit validation calls or configured `validateTrigger` events. See [Form](doc:components/form).

### Reading placeholders and inheritance

In `readPretty` mode, empty fields resolve placeholder copy following **Field > `FormItem` > `Form` > `"-"`**, while valid `0` renders unchanged. Updating `Form`'s `emptyText` or toggling between reading and editing never modifies the underlying form values.

<demo src="../src/form/__demos__/FormReadingPlaceholders.en-US.tsx"></demo>

An explicit `emptyText=""` renders blank, and a custom `renderRead` prop always takes top precedence. `emptyText` is completely separate from an editing input's `placeholder` and is never submitted or validated as field data.

## Configuration rules and boundaries

### `emptyValues`: recognizing empty models

- **Inheritance and replacement**: Field `emptyValues` overrides `FormItem`, which overrides `Form`; lists replace rather than merge. Without overrides, text fields treat `null`, `undefined`, and `""` as empty, while selection and numeric fields keep their nullish defaults.
- **Comparison semantics**: Scalars match via `includes` (`0` and `false` remain valid by default); objects match by reference identity. Empty arrays `[]` always represent an empty collection, whereas non-empty `[null]` does not.

### `emptyValue`: clear-action output

- **Defaults and action-time factories**: Omitting `emptyValue` preserves each component's default clear candidate. Where `undefined` output is supported (`InputNumber`, date/time fields), pass `emptyValue={() => undefined}`—passing `emptyValue={undefined}` leaves the default fallback active. Factories run only during actual clear actions.
- **Decoupled from `emptyValues`**: The value emitted by `emptyValue` is not automatically classified as empty (for instance, clearing back to `0` can restore a valid number).

### Required validation and controlled ownership

- **Validation scope**: Built-in `required` honors explicit `emptyValues`, whereas custom `validator`, `min`, and `max` rules continue to receive the raw model value. Because `false` is valid by default, agreement checkboxes should either list `false` in `emptyValues` or validate `value === true` explicitly.
- **Independent of ownership**: Adding `-1` or removing `undefined` in `emptyValues` never alters the `value !== undefined` controlled ownership check.
