Toggle immediately between two mutually exclusive states, supporting controlled `value` / `onValueChange`, uncontrolled `defaultValue`, and asynchronous toggle interception.

## Basic examples

### Controlled and default value

<demo src="./__demos__/SwitchDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one state value.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

## Customization and slots

### Custom colors

<demo src="./__demos__/CustomColor.en-US.tsx"></demo>

### Custom text

Switch inherits source `dir`: its unchecked handle starts at inline start and moves toward inline end when checked. `Space` / `Enter` still toggle. Direction changes do not modify values; `disabled`, `readOnly`, and `loading` states block commits.

<demo src="./__demos__/CustomText.en-US.tsx"></demo>

### Custom icons

<demo src="./__demos__/CustomIcon.en-US.tsx"></demo>

### Ripple and handle elevation

<demo src="./__demos__/HandleElevation.en-US.tsx"></demo>

## Interaction and control

### Interaction state comparison

A switch inherits `disabled` from its `CFormItem` or `CForm`. Set `disabled={false}` on an individual switch to keep it available.

Toggle disabled, read-only, and error states, then interact with the same instance. Recovery controls remain outside the target; error appearance alone does not validate data.

<demo src="./__demos__/InteractionStates.en-US.tsx"></demo>

### Loading

<demo src="./__demos__/LoadingStates.en-US.tsx"></demo>

### Focus and event order

<demo src="./__demos__/Events.en-US.tsx"></demo>

### Custom values and events

<demo src="./__demos__/StringValue.en-US.tsx"></demo>

## Async and dynamic data

### Async allow, deny and rejection

Return a boolean or `Promise` from `beforeChange` to accept or reject the toggle. While waiting, the switch shows loading, sets `aria-busy`, and ignores repeated clicks.

<demo src="./__demos__/AsyncGuard.en-US.tsx"></demo>
