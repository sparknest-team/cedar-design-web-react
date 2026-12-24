Pair a primary action with a menu of related actions in a single button group.

Selecting a menu item closes the menu by default; set `hideOnSelect={false}` to keep the popup open across repeated selections. Both segments inherit the same `variant`, `status`, and custom colors by default. Disabled segments reuse Button disabled styling without interactive feedback; group-level `disabled` also removes group elevation, while disabling only the menu trigger prevents opening and closes an uncontrolled open menu.

## Basic examples

### Basic usage

Run the primary publish action from the main button or open related actions from the menu trigger, with individual menu items supporting stable `value` payloads and `disabled` states.

<demo src="./__demos__/SplitButtonDemo.en-US.tsx"></demo>

## Appearance and states

### Variants

Compare `default`, `outline`, `tonal`, and `text` visual variants.

<demo src="./__demos__/SplitButtonVariants.en-US.tsx"></demo>

### Disabled

Compare disabling the entire group (`disabled`), only the primary button (`buttonProps.disabled`), or only the menu trigger (`triggerButtonProps.disabled`). Group-level `disabled` takes precedence over segment `disabled: false` overrides.

<demo src="./__demos__/SplitButtonDisabledActions.en-US.tsx"></demo>

### Appearance configuration comparison

Choose an axis to compare its available values side by side while keeping other settings and content identical.

<demo src="./__demos__/SplitButtonAppearance.en-US.tsx"></demo>

## Content and presentation

### Popup

Position the extra-actions menu with `placement="bottom-start"`, `offsetY={8}`, and `popupMaxHeight={160}`, and set `hideOnSelect={false}` to keep the popup open for repeated selections.

The menu trigger defaults to a localized “More actions” accessible name, which can be overridden via `aria-label` or `aria-labelledby` in `triggerButtonProps`. The primary button sits at inline start and the menu trigger at inline end; Up/Down opens the menu and skips disabled options, Home/End jumps to boundaries, Enter selects, and Escape closes and restores focus.

<demo src="./__demos__/SplitButtonRepeatSelection.en-US.tsx"></demo>

## Customization and slots

### Custom Icon

Pass a render function to `icon` to rotate the trigger arrow based on the current `open` state.

<demo src="./__demos__/SplitButtonCustomIcon.en-US.tsx"></demo>

## Interaction and control

### Controlled

External trigger buttons call `event.stopPropagation()` so the same click is not treated as an outside-document click. Control menu visibility with `open` and `onOpenChange` across external buttons, the menu trigger, and option selection.

<demo src="./__demos__/SplitButtonControlledMenu.en-US.tsx"></demo>

## Async and dynamic data

### Async Action

`onClick` is a notification callback: the component does not await returned Promises or toggle loading automatically. Control primary-button loading via `buttonProps={{ loading }}` and reset it in `finally`.

<demo src="./__demos__/SplitButtonAsyncAction.en-US.tsx"></demo>
