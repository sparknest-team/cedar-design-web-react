# Popconfirm

Open the dialog with the archive button. Keeping or archiving the draft updates the status beside it. beforeConfirm and beforeCancel can return a boolean or promise, or call done. Both actions are disabled while a guard is pending.

For a toolbar with several buttons, render it with `renderReference` and spread `bindReference()` on the archive button. The preview button works independently. Escape closes the dialog and returns focus to the archive button.

Use `type` to choose the status icon: `info` (default), `success`, `warning`, or `error`. The default `placement` is `top`. Each of the four sides supports `-start` and `-end` alignment. The popup adjusts its position when space is limited.

[Archive draft](./__demos__/PopconfirmDemo.en-US.tsx)

[API reference](API.en-US.md)
