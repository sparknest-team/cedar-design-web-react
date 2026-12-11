## Avatar API

Import `Avatar`, `AvatarGroup`, and their types from `@cedar-design/ui-react/avatar`, and the stylesheet from `@cedar-design/ui-react/avatar/style`.

### Avatar Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `imageUrl` | `string` | - | Primary avatar image URL. Changing the URL starts a new image loading state. |
| `alt` | `string` | `""` | Alternative text for the avatar image. |
| `objectFit` | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` | CSS `object-fit` mode for the image. |
| `lazy` | `boolean` | `false` | Defers fetching offscreen images when `true`. |
| `loading` | `string` | - | Placeholder image URL shown while `imageUrl` is loading; falls back to `children` when omitted. |
| `error` | `string` | - | Fallback image URL shown after `imageUrl` fails to load; alternatively supply `errorContent`. |
| `shape` | `'circle' \| 'square'` | `'circle'` | Avatar shape; inherits `AvatarGroup` when omitted inside a group. |
| `size` | `number \| string` | - | Avatar width and height; numeric values are in pixels (`px`) and strings accept CSS lengths. Can inherit from `AvatarGroup`. |
| `autoFixFontSize` | `boolean` | `true` | Automatically scales down long text initials to fit inside the avatar; can inherit from `AvatarGroup`. |
| `color` | `string` | - | Custom background color. |
| `bordered` | `boolean` | `false` | Renders an outer border around the avatar. |
| `borderColor` | `string` | - | Custom border color. |
| `hoverable` | `boolean` | `false` | Enables hover enlargement feedback. |
| `triggerType` | `'button' \| 'overlay'` | `'button'` | Presentation style of the trigger (`'button'` badge or `'overlay'` mask). A decorative trigger lets the avatar respond to `Enter` and `Space`, while an embedded interactive control keeps its own keyboard behavior. |
| `triggerIconStyle` | `CSSProperties` | - | Inline style applied to the trigger icon wrapper. |
| `triggerAriaLabel` | `string` | - | Accessible label for the interactive trigger. |

### Avatar Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Initials or custom content when `imageUrl` is omitted, or fallback content while `imageUrl` is loading. |
| `errorContent` | `ReactNode` | Custom fallback node rendered when `imageUrl` fails to load and no `error` image URL is provided. |
| `triggerIcon` | `ReactNode` | Icon or control rendered inside the button-style or overlay trigger. |

### Avatar Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onLoad` | `() => void` | Fires when the primary `imageUrl` loads. An image that has already finished loading before React hydration still reports success once. |
| `onError` | `() => void` | Fires when the primary `imageUrl` fails to load. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Handles clicks on the avatar and inside its rendered DOM subtree. Actions rendered into a separate portal host can handle their own events. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | Handles keyboard events on the avatar and inside its rendered DOM subtree. |

### Avatar Ref

`ref` (`AvatarInstance`, `HTMLDivElement`) points to the root `div` element of the avatar.

### AvatarGroup Props

Use `AvatarGroup` or `Avatar.Group` to group avatars and apply shared defaults that child avatars can override.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shape` | `'circle' \| 'square'` | `'circle'` | Shared default shape inherited by child avatars. |
| `size` | `number \| string` | - | Shared default size inherited by child avatars; numeric sizes are in pixels. |
| `autoFixFontSize` | `boolean` | `true` | Shared default text auto-fitting setting inherited by child avatars. |
| `maxCount` | `number` | `0` | Maximum number of directly visible avatars; `0` disables the limit, while overflow items collapse into a `+N` summary trigger and popover. |
| `maxStyle` | `CSSProperties` | - | Custom inline style applied to the `+N` overflow trigger avatar. |
| `maxPopoverProps` | `Omit<PopoverProps, 'children' \| 'content' \| 'renderReference'>` | - | Props forwarded to the overflow `Popover`. |
| `offset` | `number \| string` | - | Overlap offset between adjacent avatars in the group. |
| `vertical` | `boolean` | `false` | Stacks grouped avatars vertically when `true`. |
| `zIndexAscend` | `boolean` | `false` | Controls whether stacking order (`z-index`) ascends from first to last avatar. |

### AvatarGroup Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Child `Avatar` elements (flattening nested `Fragment` nodes automatically). |

### AvatarGroup Ref

`ref` (`AvatarGroupInstance`, `HTMLDivElement`) points to the group root `div` element.
