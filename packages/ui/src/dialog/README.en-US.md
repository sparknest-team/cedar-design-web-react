# Dialog

A callback-style `beforeClose` waits for `done()` to accept or `done(false)` to decline. Use `context.signal` to cancel pending work when the dialog is hidden by React Activity or unmounted. After it becomes visible again, the user can retry. Import `DialogBeforeClose`, `DialogBeforeHookContext`, and `DialogBeforeHookDone` from the dialog entry.

[Archive draft](./__demos__/DialogDemo.en-US.tsx)

## Close guards and service notifications

Use a Promise or `done` with `beforeClose` to control dismissal. The service reports thrown errors and rejected notification promises to the window. The selected action still settles and the dialog is removed. [Open the bilingual preview](#components/dialog)

## Imperative mounting containers

Use a selector or element for `popupContainer`. Set it to `false` to render inline in the service host. Invalid or unmatched selectors fall back to `body`. Call `handle.update({ popupContainer })` to move the existing dialog and keep its draft. The service removes the panel and its host after dismissal. [Open the bilingual example](#components/dialog)

See the [complete example index](EXAMPLES.en-US.md) for service calls, layout, dragging, and asynchronous closing.

[API reference](API.en-US.md)
