## Set global component defaults

Every Cedar React component (including compound members such as `Form.Item`, `Button.Group`, `Table.Column`, and `Date.Picker`) exposes a static `setPropsDefaults` method to configure default props for instances rendered afterward. Call it once during application initialization before mounting:

```ts
import { Button, ThemeProvider } from "@cedar-design/ui-react";

Button.setPropsDefaults({
  status: "primary",
  variant: "tonal",
  size: "lg",
});

// Compound and container components share the same API
ThemeProvider.setPropsDefaults({
  tag: "section",
});
```

- **Explicit props win**: Any defined prop passed directly on a JSX instance overrides the configured default.
- **Per-instance isolation and reset**: Object and array default factories (such as `styleVars: () => ({ ... })` on `ThemeProvider`) evaluate per instance so mutable references are never shared across instances. Pass `{ propName: undefined }` to restore the library's built-in default for that prop.

## Global Context (`zIndex` and ripple toggle)

Import `Context` from `@cedar-design/ui-react/context` (or from `@cedar-design/ui-react`), and pair it with the `useUIContext()` Hook whenever a React component needs to subscribe reactively:

```ts
import Context, { useUIContext } from "@cedar-design/ui-react/context";

// Raise the base z-index for future overlays or disable click ripples at startup
Context.zIndex = 3000;
Context.enableRipple = false;
```

- **`zIndex` (default `2000`)**: Sets the starting stacking base for newly opened overlays (`Dialog`, `Drawer`, `Popover`, `Select`, etc.) without retroactively altering layers that are already open.
- **`enableRipple` (default `true`)**: Controls click ripple creation globally. Setting `false` stops new ripple waves (waves already in flight finish cleanly) without disabling button or host interactions.
- **`useUIContext()`**: Subscribes to `Context` via `React.useSyncExternalStore`, updating subscribed client components while returning a deterministic server snapshot (`{ zIndex: 2000, enableRipple: true }`) during SSR.
- **SSR singleton boundary**: `Context` is a module singleton shared across React roots and concurrent server requests within the same loaded module instance; never mutate `Context` per SSR request for request isolation. Server renders start at `2000` and allocate from the current `Context.zIndex` after client hydration. Test environments keep z-index allocations deterministic for snapshots. `Context` is not a React component and takes no JSX props or children.
