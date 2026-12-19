## Popover API

Import `Popover` from `@cedar-design/ui-react/popover` and its stylesheet from `@cedar-design/ui-react/popover/style`. `Popover` uses the same interaction, positioning, and popup options as `Trigger`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `-` | Controlled visibility state, paired with `onOpenChange`. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility state. |
| `trigger` | `PopoverTrigger \| readonly PopoverTrigger[]` | `'click'` | Interaction event(s) that open and close the popover. |
| `placement` | `PopoverPlacement` | `'bottom'` | Placement of the popover relative to the trigger element. |
| `showArrow` | `boolean` | `true` | Whether to show an arrow pointing toward the reference element. |
| `popupOffset` | `number` | `10` | Gap in pixels between the trigger element and the popup. |
| `unmountOnClose` | `boolean` | `false` | Whether to unmount popup content when closed. Content stays mounted after closing by default, preserving draft inputs and React state. |
| `closeOnClickReference` | `boolean` | `true` | Whether clicking the reference element while open closes the popover. |
| `autoFitTransformOrigin` | `boolean` | `true` | Automatically adjusts `transform-origin` based on resolved placement. |
| `reference` | `HTMLElement \| SVGElement \| string` | `-` | Attaches the popover to a separate external reference element or selector. |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | Mount container for the popup; changing `popupContainer` moves a live open popup to the new container. |
| `hideEmpty` | `boolean` | `false` | Suppresses rendering when both `title` and `content` are empty. |
| `disabled` | `boolean` | `false` | Disables trigger interaction. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Heading content; names the popup via `aria-labelledby` when supplied. |
| `content` | `ReactNode` | Main body content of the popover. |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Default trigger element wrapped by `Popover`. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom reference renderer; spread `scope.bindReference()` onto the rendered trigger element. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Called when visibility requests an update. |
| `onOpen` | `() => void` | Called when the opening transition starts. |
| `onOpened` | `() => void` | Called when the opening transition completes. |
| `onClose` | `() => void` | Called when the closing transition starts. |
| `onClosed` | `() => void` | Called when the closing transition completes. |
| `onResize` | `() => void` | Called when popup or reference resize triggers repositioning. |
| `onClickOutside` | `(event: Event) => void` | Called when a pointer click occurs outside the popup and reference. |

### Instance Methods

Access `PopoverInstance` via `ref` to call the following methods:

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Imperatively opens the popover. |
| `close` | `() => void` | Imperatively closes the popover. |
| `resize` | `() => void` | Remeasures and positions the open popup. |
| `focusReference` | `() => void` | Moves focus to the current reference anchor; can be called in the same handler right after `setReference()` to focus the new anchor. |
| `setReference` | `(target?: HTMLElement \| SVGElement \| string) => void` | Updates the reference anchor target; call `getReference()` or `focusReference()` in the same handler to use the new anchor immediately. |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | Returns the active reference element. |
| `isTopLayer` | `(event?: Event) => boolean` | Checks whether this popover is the top layer and owns an optional event. |
