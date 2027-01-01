## API

Import `Avatar`, `AvatarGroup`, and their types from `@cedar-design/ui-react/avatar`, and the stylesheet from `@cedar-design/ui-react/avatar/style`.

### Avatar Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `imageUrl` | Primary avatar image URL (always a plain string; changing the URL starts a new loading cycle, or omit `imageUrl` when resolving `fileKey`-only records on demand via `resolveUrl`). | `string` | - |
| `resolveUrl` | Dynamic URL resolver and single 403 refresher for private object storage (OSS / S3 / MinIO presigned URLs or `fileKey`-only records) receiving `{ src }`: resolves on mount (or via `IntersectionObserver` when `lazy` is `true`) while showing the loading placeholder when `imageUrl` is omitted, or paints short-lived `imageUrl` directly and retries once on `<img>` error before entering the error state and firing `onError`. | `(context: { src?: string }) => string \| undefined \| Promise<string \| undefined>` | - |
| `alt` | Alternative text for the avatar image. | `string` | `""` |
| `objectFit` | CSS `object-fit` mode for the image. | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` |
| `lazy` | Defers fetching offscreen images when `true`. | `boolean` | `false` |
| `loading` | Placeholder image URL shown while `imageUrl` is loading; falls back to `children` when omitted. | `string` | - |
| `error` | Fallback image URL shown after `imageUrl` fails to load; alternatively supply `errorContent`. | `string` | - |
| `shape` | Avatar shape; inherits `AvatarGroup` when omitted inside a group. | `'circle' \| 'square'` | `'circle'` |
| `size` | Avatar width and height; numeric values are in pixels (`px`) and strings accept CSS lengths. Can inherit from `AvatarGroup`. | `number \| string` | - |
| `autoFixFontSize` | Automatically scales down long text initials to fit inside the avatar; can inherit from `AvatarGroup`. | `boolean` | `true` |
| `color` | Custom background color. | `string` | - |
| `bordered` | Renders an outer border around the avatar. | `boolean` | `false` |
| `borderColor` | Custom border color. | `string` | - |
| `hoverable` | Enables hover enlargement feedback. | `boolean` | `false` |
| `triggerType` | Presentation style of the trigger (`'button'` badge or `'overlay'` mask). A decorative trigger lets the avatar respond to `Enter` and `Space`, while an embedded interactive control keeps its own keyboard behavior. | `'button' \| 'overlay'` | `'button'` |
| `triggerIconStyle` | Inline style applied to the trigger icon wrapper. | `CSSProperties` | - |
| `triggerAriaLabel` | Accessible label for the interactive trigger. | `string` | - |

### Avatar Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Initials or custom content when `imageUrl` is omitted, or fallback content while `imageUrl` is loading. |
| `errorContent` | `ReactNode` | Custom fallback node rendered when `imageUrl` fails to load and no `error` image URL is provided. |
| `triggerIcon` | `ReactNode` | Icon or control rendered inside the button-style or overlay trigger. |

### Avatar Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onLoad` | `() => void` | Fires when the primary `imageUrl` loads. An image that has already finished loading before React hydration still reports success once. |
| `onError` | `() => void` | Fires when the primary image fails to load after exhausting any single `resolveUrl` retry. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Handles clicks on the avatar and inside its rendered DOM subtree. Actions rendered into a separate portal host can handle their own events. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | Handles keyboard events on the avatar and inside its rendered DOM subtree. |

### Avatar Methods

`ref` (`AvatarInstance`, `HTMLDivElement`) points to the root `div` element of the avatar.

### AvatarGroup Props

Use `AvatarGroup` or `Avatar.Group` to group avatars and apply shared defaults that child avatars can override.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `shape` | Shared default shape inherited by child avatars. | `'circle' \| 'square'` | `'circle'` |
| `size` | Shared default size inherited by child avatars; numeric sizes are in pixels. | `number \| string` | - |
| `autoFixFontSize` | Shared default text auto-fitting setting inherited by child avatars. | `boolean` | `true` |
| `maxCount` | Maximum number of directly visible avatars; `0` disables the limit, while overflow items collapse into a `+N` summary trigger and popover. | `number` | `0` |
| `maxStyle` | Custom inline style applied to the `+N` overflow trigger avatar. | `CSSProperties` | - |
| `maxPopoverProps` | Props forwarded to the overflow `Popover`. | `Omit<PopoverProps, 'children' \| 'content' \| 'renderReference'>` | - |
| `offset` | Overlap offset between adjacent avatars in the group. | `number \| string` | - |
| `vertical` | Stacks grouped avatars vertically when `true`. | `boolean` | `false` |
| `zIndexAscend` | Controls whether stacking order (`z-index`) ascends from first to last avatar. | `boolean` | `false` |

### AvatarGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Child `Avatar` elements (flattening nested `Fragment` nodes automatically). |

### AvatarGroup Methods

`ref` (`AvatarGroupInstance`, `HTMLDivElement`) points to the group root `div` element.

## Types

```ts
import {
  avatarObjectFits,
  AvatarGroup,
  Avatar,
  type AvatarGroupInstance,
  type AvatarGroupProps,
  type AvatarInstance,
  type AvatarProps,
  type AvatarShape,
} from '@cedar-design/ui-react'
```

```ts
export type AvatarInstance = HTMLDivElement
export type AvatarGroupInstance = HTMLDivElement
```

## CSS Variables

Text, summary counts and button trigger icons use the primary content `color` by default. Borders follow the container surface; only icons on dark interaction overlays use `content-on-dark`. The avatar `fill-4` background, button background/hover levels and translucent black overlay remain component visual values. When overriding the avatar background with `color`, also check text contrast and override `text-color` if needed.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                           | Default / condition                                         | Affected styles                             |
| -------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------- |
| `--c-avatar-background-color`                      | `var(--c-sys-color-fill-strong)`                                     | `background-color`                          |
| `--c-avatar-border-color`                          | `var(--c-sys-color-surface-default)`                        | `border`                                    |
| `--c-avatar-border-width`                          | `2px`                                                       | `border`                                    |
| `--c-avatar-circle-border-radius`                  | `50%`                                                       | `border-radius`                             |
| `--c-avatar-font-size-max-count`                   | `20px`                                                      | `font-size`                                 |
| `--c-avatar-font-size-text`                        | `20px`                                                      | `font-size`                                 |
| `--c-avatar-font-weight-text`                      | `500`                                                       | `font-weight`                               |
| `--c-avatar-group-item-border`                     | `var(--c-sys-color-surface-default)`                        | `border`                                    |
| `--c-avatar-group-item-border-width`               | `2px`                                                       | `border`                                    |
| `--c-avatar-group-offset`                          | `-10px`                                                     | `margin-block-start`, `margin-inline-start` |
| `--c-avatar-group-popover-item-spacing`            | `8px`                                                       | `gap`                                       |
| `--c-avatar-hover-transform`                       | `scale(1.1)`                                                | `transform`                                 |
| `--c-avatar-max-count-text-color`                  | `var(--c-sys-color-content-primary)`                        | `color`                                     |
| `--c-avatar-motion-duration`                       | `0.2s`                                                      | `transition`                                |
| `--c-avatar-size-default`                          | `40px`                                                      | `height`, `width`                           |
| `--c-avatar-size-trigger-button`                   | `20px`                                                      | `height`, `width`                           |
| `--c-avatar-size-trigger-icon`                     | `12px`                                                      | `font-size`                                 |
| `--c-avatar-spacing-trigger-button-bottom`         | `4px`                                                       | `bottom`                                    |
| `--c-avatar-spacing-trigger-button-right`          | `4px`                                                       | `inset-inline-end`                          |
| `--c-avatar-square-border-radius`                  | `4px`                                                       | `border-radius`                             |
| `--c-avatar-text-color`                            | `var(--c-sys-color-content-primary)`                        | `color`                                     |
| `--c-avatar-text-padding-inline`                   | `4px`                                                       | `padding-inline`                            |
| `--c-avatar-trigger-button-background-color`       | `var(--c-sys-color-fill-subtle)`                                     | `background-color`                          |
| `--c-avatar-trigger-button-background-color-hover` | `var(--c-sys-color-fill-default)`                                     | `background-color`                          |
| `--c-avatar-trigger-button-border-radius`          | `50%`                                                       | `border-radius`                             |
| `--c-avatar-trigger-icon-button`                   | `var(--c-sys-color-content-primary)`                        | `color`                                     |
| `--c-avatar-trigger-overlay-background-color`      | `color-mix(in srgb, var(--c-color-black) 60%, transparent)` | `background-color`                          |
| `--c-avatar-trigger-overlay-font-size`             | `16px`                                                      | `font-size`                                 |
| `--c-avatar-trigger-overlay-icon`                  | `var(--c-sys-color-content-on-dark)`                        | `color`                                     |
| `--c-avatar-z-index-overlay`                       | `0`                                                         | `z-index`                                   |
| `--c-avatar-z-index-overlay-hover`                 | `2`                                                         | `z-index`                                   |
| `--c-avatar-z-index-trigger`                       | `1`                                                         | `z-index`                                   |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-avatar-border-color: var(--c-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Reduced motion

Built-in CSS transitions follow `prefers-reduced-motion: reduce`. Removing transitions does not change final visibility, selected/expanded state or event semantics. Applications control custom animations inside slots.
