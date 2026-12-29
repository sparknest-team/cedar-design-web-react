This guide explains controlled ownership, uncontrolled defaults, and clear-action outputs (`emptyValue`) in Cedar React through observable interaction outcomes. Examples below set `editMode="direct"` explicitly so deferred confirmation drafts (`click` / `dblclick`) do not obscure state ownership.

## 1. Separate four independent questions

| Question | What determines it? | Example |
| --- | --- | --- |
| Who owns the final current value? | `value` (or `checked` / `open`) and the component ownership check | Parent passes `"A"` and ignores updates; settled value stays `"A"` |
| Is this only an initial seed value? | `defaultValue` (or `defaultChecked` / `defaultOpen`) | Starts at `"Hangzhou"`, user edits it to `"Suzhou"` internally |
| What candidate value does the clear button propose? | `emptyValue` | Clearing proposes `null`, `""`, or the return value of a factory |
| Is a value treated as empty in read mode or required validation? | `emptyValues` and `emptyText` (see [Empty values and reading placeholders](doc:guide/empty-values)) | `Input` renders `null` blank, while `"EMPTY"` renders literal text |

**Controlled means the parent component owns the final committed state**—it does not mean disabled, unfocusable, or stripped of events. `emptyValue` answers only the clear-action output question; it never implicitly rewrites ownership rules or empty-value recognition lists.

## 2. Uncontrolled: provide a seed and let the component store later edits

```tsx
import { useState } from "react";
import { Button } from "@cedar-design/ui-react/button";
import { Input } from "@cedar-design/ui-react/input";
import { Space } from "@cedar-design/ui-react/space";

export default function UncontrolledSeedExample() {
  const [seed, setSeed] = useState("Hangzhou");
  const [instanceKey, setInstanceKey] = useState(0);
  const [lastCandidate, setLastCandidate] = useState<string | null>();

  return (
    <Space orientation="vertical">
      <Input
        key={instanceKey}
        defaultValue={seed}
        editMode="direct"
        onValueChange={setLastCandidate}
      />
      <div>Seed: {seed}; last candidate: {JSON.stringify(lastCandidate)}</div>
      <Space>
        <Button onClick={() => setSeed("Beijing")}>Update defaultValue only</Button>
        <Button onClick={() => setInstanceKey(k => k + 1)}>Remount via key</Button>
      </Space>
    </Space>
  );
}
```

| Action | Input display | Parent `seed` | Explanation |
| --- | --- | --- | --- |
| Initial mount | Hangzhou | Hangzhou | Reads `defaultValue` once on mount |
| Replace text with "Suzhou" | Suzhou | Hangzhou | Component stores the edit internally; `onValueChange` only observes candidates |
| Click "Update defaultValue only" | Still Suzhou | Beijing | `defaultValue` is not a reset command and never overwrites active edits |
| Click "Remount via key" | Beijing | Beijing | Freshly mounted instance reads the latest `defaultValue` |

**Passing `onValueChange` without binding `value` still leaves the component uncontrolled.** Switch to controlled props whenever your application needs to update or reset the active value programmatically.

## 3. Controlled and accepting updates: parent stores and writes back state

```tsx
import { useState } from "react";
import { Button } from "@cedar-design/ui-react/button";
import { Input } from "@cedar-design/ui-react/input";
import { Space } from "@cedar-design/ui-react/space";

export default function ControlledAcceptExample() {
  const [text, setText] = useState<string | null>("A");

  return (
    <Space orientation="vertical">
      <Input value={text} editMode="direct" onValueChange={setText} />
      <div>Parent state: {JSON.stringify(text)}</div>
      <Button onClick={() => setText("C")}>Parent sets C</Button>
    </Space>
  );
}
```

State flows in a standard React one-way loop:

```text
Parent state text="A" → passed down via value="A"
User enters "B" → Input calls onValueChange("B")
Parent runs setText("B") → re-renders with value="B" → display settles on "B"
```

Unlike React's native `<input value={null} />`, **Cedar React's `Input` natively accepts `string | null`**, remaining strictly controlled while displaying `null` as blank text.

## 4. Controlled and rejecting or conditionally filtering updates

An event callback means the user *proposed* a candidate, not that the value was accepted. If the parent leaves its state unchanged (or filters updates conditionally), the settled UI reflects the parent's `value`:

```tsx
import { useState } from "react";
import { Checkbox } from "@cedar-design/ui-react/checkbox";
import { Space } from "@cedar-design/ui-react/space";
import { Switch } from "@cedar-design/ui-react/switch";

export default function ConditionalAcceptExample() {
  const [enabled, setEnabled] = useState(false);
  const [allowUpdate, setAllowUpdate] = useState(false);
  const [requested, setRequested] = useState<unknown>();

  return (
    <Space orientation="vertical">
      <Checkbox
        checked={allowUpdate}
        onValueChange={next => setAllowUpdate(next === true)}
      >
        Parent accepts updates
      </Checkbox>
      <Switch
        value={enabled}
        onValueChange={next => {
          setRequested(next);
          if (allowUpdate && typeof next === "boolean") {
            setEnabled(next);
          }
        }}
      />
      <div>Parent value: {String(enabled)}; candidate: {JSON.stringify(requested)}</div>
    </Space>
  );
}
```

::: tip Read-only presentation vs. state ownership
Rejecting updates demonstrates ownership boundaries and conditional guards. For genuinely non-editable fields, pass `readOnly`, `readPretty`, or `disabled` so focus, text selection, and accessibility attributes behave properly.
:::

## 5. Prop pairs across Cedar React models

A single component can expose multiple independent state models (for example, `Select` separates its committed selection `value` from its dropdown visibility `open`):

| Model | Controlled prop | Uncontrolled seed prop | Change callback | Representative components |
| --- | --- | --- | --- | --- |
| Field value | `value` | `defaultValue` | `onValueChange` (plus commit `onChange`) | `Input`, `InputNumber`, `Textarea`, `Select`, `Date`, `Time`, `Slider`, `Rate` |
| Boolean checked | `checked` / `value` | `defaultChecked` / `defaultValue` | `onValueChange` / `onChange` | `Checkbox`, `Radio`, `Switch` |
| Popup visibility | `open` | `defaultOpen` | `onOpenChange` | `Select`, `Date`, `Dialog`, `Drawer`, `Popover`, `Tooltip`, `Popconfirm` |
| Pagination dual models | `value`, `pageSize` | `defaultValue`, `defaultPageSize` | `onValueChange`, `onPageSizeChange` | `Pagination` |
| Collapsible filter bar | `collapsed` | `defaultCollapsed` | `onCollapsedChange` | `FilterForm` |

You can control `value` while leaving `open` uncontrolled (or vice versa). In deferred confirmation modes (`editMode="click" | "dblclick"`), in-progress edits live in an internal draft until confirmed (`Enter` or confirm action emits `onValueChange` / `onCommit`), while `Escape` discards the draft and restores the parent's `value`.

## 6. The `value !== undefined` ownership predicate and `emptyValue`

Components such as `Input`, `InputNumber`, `Switch`, `Slider`, and `Select` determine controlled ownership per render via:

```ts
// Conceptual ownership predicate
const isControlled = props.value !== undefined;
```

Empty string `""`, `0`, `false`, and supported `null` values are **all defined controlled values**. A component only drops back to uncontrolled mode if the parent actually passes `value={undefined}` back down:

| Clear candidate | Parent handler action | Returned `value` prop | Resulting ownership |
| --- | --- | --- | --- |
| `null` | Store as-is | `null` | **Stays controlled** (on nullable fields) |
| `""` | Store as-is | `""` | **Stays controlled** |
| `undefined` | Store as-is | `undefined` | **Becomes uncontrolled** (`value !== undefined` is `false`) |
| `undefined` | Normalize via `next ?? null` | `null` | **Stays controlled** (recommended) |
| Any candidate | Ignore update, keep `"A"` | `"A"` | **Retains original controlled state** |

## 7. `emptyValue` forms and default clear candidates

Cedar's shared `resolveEmptyValue` helper distinguishes omitted overrides from explicit factory outputs:

| JSX configuration | Behavior |
| --- | --- |
| `emptyValue` omitted | Uses the component's built-in default clear candidate |
| `emptyValue={undefined}` | Identical to omitting `emptyValue`; does **not** force `undefined` output |
| `emptyValue={() => undefined}` | Explicitly emits `undefined` on clear where supported (`InputNumber`, `Select`, `Date`, etc.) |
| `emptyValue={null}` | Explicitly emits `null` on clear |
| `emptyValue="EMPTY"` | Emits the literal string `"EMPTY"` on clear |
| `emptyValue={() => []}` | Creates a fresh empty array on each clear action for multi-select models |

Default clear candidates without an `emptyValue` override:

| Component / path | Default candidate |
| --- | --- |
| `Input` clear button | `""` (empty string); `emptyValue={null}` emits `null` on clear click, whereas deleting text via Backspace emits `""` |
| `InputNumber` clear button | `undefined`; pair `emptyValue={null}` with `onValueChange={next => setQty(next ?? null)}` in controlled forms |
| `Select` single (no `value: ""` option) | `""` (empty string) |
| `Select` single (with a valid `value: ""` option such as "All") | `undefined` (distinguishes "All" from unselected; use `emptyValue={null}` when controlled) |
| `Select` multiple | `[]` (protected `disabled` selections are preserved) |

### Recommended pattern: normalize nullable numbers at the parent boundary

```tsx
import { useState } from "react";
import { InputNumber } from "@cedar-design/ui-react/input-number";

export default function NormalizedControlledNumber() {
  const [quantity, setQuantity] = useState<number | null>(12);

  return (
    <InputNumber
      value={quantity}
      emptyValue={null}
      editMode="direct"
      clearable
      onValueChange={next => {
        // Always use ?? rather than || so valid zero (0) is preserved
        setQuantity(next ?? null);
      }}
    />
  );
}
```

## 8. Decouple UI empty values from backend transport payloads

Your React state can keep `null` to preserve strict controlled ownership while mapping `null` to omitted properties (`undefined`) only when serializing API payloads:

```tsx
import { useState } from "react";
import { Button } from "@cedar-design/ui-react/button";
import { Input } from "@cedar-design/ui-react/input";
import { InputNumber } from "@cedar-design/ui-react/input-number";
import { Space } from "@cedar-design/ui-react/space";

export default function FormPayloadExample() {
  const [form, setForm] = useState<{ name: string | null; quantity: number | null }>({
    name: null,
    quantity: null,
  });
  const [payloadText, setPayloadText] = useState("Not submitted yet");

  function handleReset() {
    setForm({ name: null, quantity: null });
  }

  function handleSubmit() {
    const payload = {
      name: form.name === null ? undefined : form.name,
      quantity: form.quantity === null ? undefined : form.quantity,
    };
    setPayloadText(JSON.stringify(payload));
  }

  return (
    <Space orientation="vertical">
      <Input
        value={form.name}
        emptyValue={null}
        editMode="direct"
        clearable
        onValueChange={name => setForm(prev => ({ ...prev, name }))}
      />
      <InputNumber
        value={form.quantity}
        emptyValue={null}
        editMode="direct"
        clearable
        onValueChange={next => setForm(prev => ({ ...prev, quantity: next ?? null }))}
      />
      <Space>
        <Button onClick={handleReset}>Reset state</Button>
        <Button status="primary" onClick={handleSubmit}>Build payload</Button>
      </Space>
      <div>Payload: {payloadText}</div>
    </Space>
  );
}
```

## 9. Troubleshooting checklist

1. **Identify the exact state model**: Is the issue on `value`, `open`, or an uncommitted `editMode="click"` draft?
2. **Inspect the runtime prop value**: Log the actual `value` passed on render (`undefined` vs `null` vs `""`), not just the TypeScript type annotation.
3. **Log candidate callbacks**: Inspect `onValueChange` arguments and verify whether the parent called `setState` or accidentally coerced `0` / `false` with `||`.
4. **Separate clear paths**: Distinguish clear-icon clicks (`emptyValue`), manual Backspace deletion, popup cancellation, and `Form` `reset()`.
5. **Verify `emptyValue` form**: Check whether `emptyValue` is omitted, `null`, a literal string, or `() => undefined`.
