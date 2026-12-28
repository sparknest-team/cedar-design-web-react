## API

Import `Upload`, `UploadProps`, `UploadInstance`, `useUploader`, and related public types (`UploadFileItem`, `UploadStatus`, `UploadListType`, `UploadImageFit`, `UploadResolveType`, `UploadRejectedFile`, `UploadRequestOptions`, `UploadCustomRequest`, `UploadUseUploaderOptions`, etc.) from `@cedar-design/ui-react/upload`. The stylesheet is `@cedar-design/ui-react/upload/style`.

`useUploader(options: UploadUseUploaderOptions)` is also exported as a headless queue and upload transport hook.

### Upload Props

When a controlled attachment keeps its `uid` and receives a new `File` or `URL`, it can request removal independently; an approval from `beforeRemove` for the previous attachment no longer affects the current item.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled file queue as `UploadFileItem` records; each item carries a stable `uid`, `status`, and `percent`. | `UploadFileItem[] \| null` | `-` |
| `defaultValue` | Initial file queue in uncontrolled mode. | `UploadFileItem[]` | `[]` |
| `accept` | Accepted file types (MIME types or file extensions). | `string` | `-` |
| `multiple` | Allow selecting multiple files at once. | `boolean` | `false` |
| `directory` | Enable directory selection on the native file input. | `boolean` | `false` |
| `capture` | Media capture attribute forwarded to the native file input (`UploadCapture`). | `boolean \| 'user' \| 'environment'` | `-` |
| `draggable` | Enable drag-and-drop file intake; drag feedback (`dragOver`) stays active when crossing descendants of the same drop zone, clears when the trigger becomes unavailable, and nested drops are handled by the closest enabled drop zone under the pointer. | `boolean` | `false` |
| `reupload` | Allow re-selecting a file to replace an existing queue entry. | `boolean` | `false` |
| `maxFiles` | Maximum number of queued files; excess files report `onExceed` and `onRejected` (`'max-files'`). | `number` | `-` |
| `maxFileSize` | Maximum individual file size in bytes. | `number` | `-` |
| `maxTotalSize` | Maximum combined queue size in bytes. | `number` | `-` |
| `beforeAdd` | Intercept batch additions and return the adjusted `File` array. | `(files: File[]) => File[] \| Promise<File[]>` | `-` |
| `beforeRead` | Guard individual file reading (`UploadBeforeRead`); return `false` to reject or return a replacement `File`. | `(file: File) => boolean \| File \| Promise<boolean \| File>` | `-` |
| `beforeUpload` | Guard upload dispatch (`UploadBeforeUpload`); return `false` to cancel sending or return a replacement `File` / `Blob`. | `(file: UploadFileItem) => boolean \| File \| Blob \| Promise<boolean \| File \| Blob>` | `-` |
| `beforeRemove` | Guard removal (`UploadBeforeRemove`); return `false` or reject to keep the file. | `(file: UploadFileItem, fileList: UploadFileItem[]) => boolean \| Promise<boolean>` | `-` |
| `requestChoose` | Intercept trigger clicks before opening the native picker (`UploadRequestChoose`), calling `chooseFile()` when ready. | `(chooseFile: () => Promise<void>, event: Event) => void \| Promise<void>` | `-` |

Automatic submission begins after the selected files have reported `onRead`. If the field becomes `disabled` or `readOnly` during an upload, active requests can still update the queue, while `onProgress`, `onSuccess`, and `onError` are suppressed while locked. A disabled field cancels download link activation, whereas read-only fields can still download files. Local object URLs (`object-url`) remain usable while an accepted file or an open preview still references them.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `autoUpload` | Automatically start uploading files after `onRead` has been reported. | `boolean` | `true` |
| `action` | Target endpoint URL for the default XHR request. | `string` | `-` |
| `method` | HTTP method for the default upload request. | `string` | `'post'` |
| `name` | Multipart form field name, resolved statically or per file. | `string \| ((file: UploadFileItem) => string)` | `'file'` |
| `headers` | Request headers object or per-file sync/async resolver function. | `UploadHeaders` | `-` |
| `data` | Extra form payload fields or per-file sync/async resolver function. | `UploadData` | `-` |
| `withCredentials` | Send cross-site credentials (cookies) on default XHR requests. | `boolean` | `false` |
| `isSuccessResponse` | Custom predicate deciding whether a completed XHR response succeeded (`UploadIsSuccessResponse`). | `(xhr: XMLHttpRequest, file: UploadFileItem) => boolean` | `-` |
| `customRequest` | Replace default transport (`UploadCustomRequest`) and optionally return an `{ abort() }` handle. If `abort()` synchronously replaces a controlled queue entry, the old cancel or remove operation leaves the replacement intact. Changing the URL of an entry without a local `File` cancels its previous request and ignores late callbacks. | `(options: UploadRequestOptions) => UploadRequest \| Promise<UploadRequest \| void> \| void` | `-` |
| `resolveType` | Strategy for resolving local file URLs (`UploadResolveType`). | `'file' \| 'data-url' \| 'object-url'` | `'object-url'` |
| `createThumbnailUrl` | Custom thumbnail URL generator (`UploadCreateThumbnailUrl`). | `(options: UploadThumbnailOptions) => string \| Promise<string \| undefined> \| undefined` | `-` |
| `listType` | File list presentation layout (`UploadListType`). | `'text' \| 'picture' \| 'picture-card'` | `'text'` |
| `imageFit` | Thumbnail `object-fit` mode (`UploadImageFit`). | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` |
| `triggerPosition` | Position of the upload trigger relative to the file list (`UploadTriggerPosition`). | `'before' \| 'after'` | `'after'` |
| `initialTriggerInteractive` | Enable interactive attributes on the default trigger prior to client hydration. | `boolean` | `false` |
| `preview` | Enable built-in image and video previewing. | `boolean` | `true` |
| `showFileList` | Render the file queue list. | `boolean` | `true` |
| `showUploadButton` | Render the upload chooser trigger. | `boolean` | `true` |
| `showCancelButton` | Show the cancel button on active uploads. | `boolean` | `true` |
| `showRemoveButton` | Show the remove button on file items. | `boolean` | `true` |
| `showRetryButton` | Show the retry button on failed uploads. | `boolean` | `true` |
| `showPreviewButton` | Show the preview button on previewable items. | `boolean` | `true` |
| `showDownloadButton` | Show the download link control on items with a `url`. | `boolean` | `false` |
| `disabled` | Disable upload and download interactions (inherits from form context when omitted). | `boolean` | `-` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | Prevent modifying the queue while still allowing preview and download (inherits from form context when omitted). | `boolean` | `-` |
| `elevation` | Elevation shadow level (`true` or `0`–`24`). | `boolean \| number` | `false` |
| `ripple` | Enable ripple feedback on the default trigger button. | `boolean` | `true` |
| `editMode` | Editing mode: `'direct'` edits in place; `'click'` and `'dblclick'` edit a draft in a popup. Dismissing the deferred editor stops queued chooser, file intake, removal, and upload actions; later actions work normally when the owner keeps a controlled editor open. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled popup editor visibility in deferred editing modes. | `boolean` | `-` |
| `defaultOpen` | Initial popup editor visibility in uncontrolled deferred editing modes. | `boolean` | `false` |
| `openTriggerTarget` | Interactive target that opens the popup editor. | `'field' \| 'icon'` | `'field'` |
| `popupContainer` | Mounting target for the popup editor and video preview drawer, or `false` for inline mounting. | `string \| HTMLElement \| false` | `-` |
| `placeholder` | Placeholder displayed on the popup editor trigger when empty. | `string` | `-` |
| `beforeCommit` | Commit guard for deferred popup editing. | `CommitGuard<UploadFileItem[] \| null>` | `-` |
| `clearable` | Show a clear action inside the popup editor. | `boolean` | `false` |
| `emptyValue` | Value produced when clearing in popup editing (defaults to `[]`). | `UploadFileItem[] \| null \| (() => UploadFileItem[] \| null)` | `-` |
| `emptyValues` | Custom empty-value set for read presentation and forms. | `readonly unknown[]` | `-` |
| `emptyText` | Fallback text when empty in `readPretty` or popup trigger summary mode. | `string` | `'-'` |
| `readPretty` | Render a read-only file summary view (inherits from form context when omitted). | `boolean` | `-` |
| `className` | Additional CSS class name on the root element. | `string` | `-` |
| `style` | Inline CSS styles on the root element. | `CSSProperties` | `-` |

### Upload Slots

The default chooser is requested by clicks originating inside the upload trigger. Portaled trigger content can open the picker explicitly by calling the supplied `chooseFile()`.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderTrigger` | `(scope: UploadTriggerSlotProps) => ReactNode` | Customize the file trigger; `scope` supplies `{ chooseFile, dragOver, disabled, describedBy }`. |
| `renderItem` | `(scope: UploadItemSlotProps) => ReactNode` | Customize file list rows; `scope` supplies `{ file, index, remove, retry, abort, replace }`. |
| `renderRemoveButton` | `(scope: UploadItemSlotProps) => ReactNode` | Customize the remove control inside default file rows. |
| `renderRead` | `(scope: { value: UploadFileItem[] \| null; text: string }) => ReactNode` | Render a custom file summary in `readPretty` mode. |

### Upload Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(files: UploadFileItem[] \| null) => void` | Fired when queue changes are proposed or committed; retrying the same file synchronously from `onValueChange` supersedes the previous attempt's pending completion callback. |
| `onChange` | `(files: UploadFileItem[] \| null, changed?: UploadFileItem) => void` | Fired when the queue changes, optionally receiving the `changed` file entry. |
| `onRead` | `(file: UploadFileItem) => void` | Fired when a file finishes local reading and enters `'ready'` status. |
| `onRejected` | `(files: UploadRejectedFile[]) => void` | Fired when files are rejected, reporting `{ file, reason, message }` entries (`UploadRejectedReason`). |
| `onExceed` | `(files: File[], current: UploadFileItem[]) => void` | Fired with excess `File` items and the current queue when `maxFiles` is exceeded. |
| `onProgress` | `(file: UploadFileItem, event: UploadProgressEvent) => void` | Fired on upload progress updates, carrying the current queue entry's metadata and percentage. |
| `onSuccess` | `(file: UploadFileItem) => void` | Fired when an upload completes successfully, carrying the current queue entry's metadata and `response`. |
| `onError` | `(file: UploadFileItem) => void` | Fired when an upload fails, carrying the current queue entry's metadata and `error`. |
| `onReplace` | `(file: UploadFileItem, previous: UploadFileItem) => void` | Fired when a queue item is replaced, receiving the new entry and `previous` entry. |
| `onRemove` | `(file: UploadFileItem) => void` | Fired after `beforeRemove` approves and the item is removed from the queue. |
| `onPreview` | `(file: UploadFileItem, event: UploadPreviewEvent) => void` | Fired before opening preview; call `event.preventDefault()` to take over previewing. |
| `onOpenChange` | `(open: boolean) => void` | Fired when popup editor visibility changes are requested. |

### Upload Methods

Access `UploadInstance` (aliased as `UploadExpose`) via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `chooseFile` | `() => Promise<void>` | Open the native file chooser dialog programmatically. |
| `submit` | `(file?: UploadFileItem) => Promise<void>` | Submit a specific file, or omit `file` to submit all ready files in the queue. |
| `retry` | `(file: UploadFileItem) => Promise<void>` | Retry a failed or canceled file upload. |
| `abort` | `(file?: UploadFileItem) => void` | Cancel an active upload for `file`; calling `abort()` without a file cancels active requests and stops automatic uploads already queued for dispatch, while files yet to start retain their status and can be submitted manually. |
| `remove` | `(file: UploadFileItem) => Promise<void>` | Run `beforeRemove` and remove `file` from the queue. |
| `replace` | `(file: UploadFileItem, replacement?: File) => Promise<void>` | Replace `file` with `replacement`, or open the file chooser to pick a replacement when `replacement` is omitted. |
| `reset` | `() => void` | Cancel active requests/guards and reset the queue to its initial state. |
| `clearSuccess` | `() => void` | Remove all entries with `'success'` status from the queue. |
| `clearError` | `() => void` | Remove all entries with `'error'` status from the queue. |
| `getFiles` | `(status?: UploadStatus) => UploadFileItem[]` | Return cloned queue entries, optionally filtered by `UploadStatus`. |
| `preview` | `(file: UploadFileItem) => void` | Open preview for `file` (can also open an image or video outside the current list on its own). |
| `closePreview` | `() => void` | Close any active built-in preview and release retained preview object URLs. |

### UploadFileItem Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `uid` | Stable unique identifier for the queue entry. | `string` | `-` |
| `status` | Current lifecycle status (`UploadStatus`). | `'ready' \| 'reading' \| 'uploading' \| 'success' \| 'error' \| 'canceled' \| 'removed'` | `-` |
| `percent` | Upload progress percentage (`0`–`100`). | `number` | `-` |
| `name` | File name. | `string` | `-` |
| `size` | File size in bytes. | `number` | `-` |
| `type` | File MIME type. | `string` | `-` |
| `file` | Underlying local `File` instance. | `File` | `-` |
| `url` | Remote file URL or resolved local preview URL. | `string` | `-` |
| `thumbnailUrl` | Resolved or custom thumbnail URL. | `string` | `-` |
| `duration` | Video duration in seconds (omitted when unknown). | `number` | `-` |
| `fit` | Per-item override for thumbnail `object-fit` (`UploadImageFit`). | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `-` |
| `response` | Server or custom transport response payload. | `unknown` | `-` |
| `error` | Error payload when `status` is `'error'`. | `unknown` | `-` |

## Types

```ts
import {
  Upload,
  useUploader,
  type UploadBeforeRead,
  type UploadBeforeRemove,
  type UploadBeforeUpload,
  type UploadCapture,
  type UploadCreateThumbnailUrl,
  type UploadCustomRequest,
  type UploadData,
  type UploadEmits,
  type UploadExpose,
  type UploadFileItem,
  type UploadHeaders,
  type UploadImageFit,
  type UploadInstance,
  type UploadIsSuccessResponse,
  type UploadItemSlotProps,
  type UploadListType,
  type UploadPreviewEvent,
  type UploadProgressEvent,
  type UploadProps,
  type UploadRejectedFile,
  type UploadRejectedReason,
  type UploadRenderFile,
  type UploadRequest,
  type UploadRequestChoose,
  type UploadRequestOptions,
  type UploadResolveType,
  type UploadSlots,
  type UploadStatus,
  type UploadStyleProps,
  type UploadThumbnailOptions,
  type UploadTriggerPosition,
  type UploadTriggerSlotProps,
  type UploadUseUploaderOptions,
} from '@cedar-design/ui-react'
```

## Cover attachments and video duration

`reupload` (default `false`) enables per-item replacement even when `maxFiles` has already been reached. Calling `replace(file, replacement?: File): Promise<void>` on `ref` (`UploadInstance`)—or via `replace` in `renderItem`'s `UploadItemSlotProps`—opens a single-file picker or validates a supplied `File`, respecting `disabled`, `readOnly`, and `requestChoose`. Validation (`accept`, `beforeAdd`, `beforeRead`, and count/byte limits excluding the replaced item) and `beforeRemove` run before proposing an atomic in-place replacement with a new `uid`. Picker cancellation, validation rejection, guard veto, or a stale target leaves the existing item untouched. When approved, `Upload` proposes the updated queue via `onValueChange`, `onReplace(next, previous)`, and `onChange` without firing `onRemove` or deleting remote files. Once accepted by a controlled parent, obsolete transport callbacks from the previous item are ignored, and upload failures on the replacement item can be retried with `retry()`.

`UploadFileItem.duration?: number` stores duration in seconds and renders as `mm:ss` or `h:mm:ss` (hidden when unknown or non-finite). Metadata probing runs only for local video `File` objects, waiting at most 5 seconds and cleaning up temporary media resources; supply `duration` directly on server-hydrated remote video records. Video previews mount inside `popupContainer`.

Customize the duration badge with `--c-upload-duration-background-color` (`var(--c-sys-color-surface-tooltip)`), `--c-upload-duration-color` (`var(--c-sys-color-content-on-dark)`), `--c-upload-duration-border-radius` (`var(--c-sys-radius-sm)`), `--c-upload-duration-padding` (`var(--c-sys-space-1) var(--c-sys-space-2)`), and `--c-upload-duration-font-size` (`var(--c-sys-font-size-sm)`).

### Async operation feedback

While `beforeAdd`, `beforeRead`, `beforeUpload`, or `beforeRemove` hooks are awaited, `Upload` displays busy feedback and sets `aria-busy`. Rejection or completion restores normal interaction, and repeated activation does not start duplicate operations for the same target. `Promise` values returned by notification callbacks such as `onChange` or `onProgress` do not affect busy state; distinct files remain concurrent while guard feedback aggregates all active `before*` tasks.

`useUploader()` exposes read-only `guardPending`, aggregating currently awaited `before*` hooks (independent of network upload progress).

Calling `reset()` while `disabled` or `readOnly` is a no-op and does not clear unfinished guard state. Late `beforeAdd` errors from work cancelled by `reset()`, React `Activity` suspension, or unmount do not emit `onRejected`, nor do errors settling while `disabled` or `readOnly`. If `onRejected` or `onExceed` synchronously calls `reset()`, prepared files from that batch are not committed; if `onValueChange`, `onChange`, or `onRead` synchronously calls `reset()`, remaining notifications from the superseded operation stop immediately.

In deferred popup editing (`editMode="click"` / `"dblclick"`), confirmation waits until file preparation and `before*` hooks settle, whereas closing or cancelling the popup editor remains available at any time.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                  | Default / condition                         | Affected styles                 |
| ----------------------------------------- | ------------------------------------------- | ------------------------------- |
| `--c-upload-action-size`                  | `var(--c-sys-control-touch-target)`         | `height`, `width`               |
| `--c-upload-color-active`                 | `var(--c-sys-color-action-primary)`         | `accent-color`, `border-color`  |
| `--c-upload-background-color`             | `var(--c-sys-color-surface-default)`        | `background`                    |
| `--c-upload-border-color`                 | `var(--c-sys-color-border-default)`         | `border`                        |
| `--c-upload-border-radius`                | `var(--c-sys-radius-md)`                    | `border-radius`                 |
| `--c-upload-card-size`                    | `calc(var(--c-sys-control-height-md) * 2)`  | `height`, `min-height`, `width` |
| `--c-upload-disabled-opacity`             | `0.56`                                      | `opacity`                       |
| `--c-upload-duration-background-color`    | `var(--c-sys-color-surface-tooltip)`        | `background`                    |
| `--c-upload-duration-color`               | `var(--c-sys-color-content-on-dark)`        | `color`                         |
| `--c-upload-duration-font-size`           | `var(--c-sys-font-size-sm)`                 | `font-size`                     |
| `--c-upload-duration-padding`             | `var(--c-sys-space-1) var(--c-sys-space-2)` | `padding`                       |
| `--c-upload-duration-border-radius`       | `var(--c-sys-radius-sm)`                    | `border-radius`                 |
| `--c-upload-error-color`                  | `var(--c-sys-color-content-danger)`         | `color`                         |
| `--c-upload-font-size`                    | `var(--c-sys-font-size-md)`                 | `font-size`                     |
| `--c-upload-gap`                          | `var(--c-sys-space-4)`                      | `gap`                           |
| `--c-upload-background-color-hover`       | `var(--c-sys-color-state-hover)`            | `background`                    |
| `--c-upload-item-min-height`              | `var(--c-sys-control-height-md)`            | `min-height`                    |
| `--c-upload-item-padding`                 | `var(--c-sys-space-4)`                      | `padding`                       |
| `--c-upload-progress-height`              | `var(--c-sys-space-2)`                      | `height`                        |
| `--c-upload-secondary-text-color`         | `var(--c-sys-color-content-secondary)`      | `color`                         |
| `--c-upload-status-danger-color`          | `var(--c-sys-color-status-danger)`          | `background`, `border-color`    |
| `--c-upload-status-info-color`            | `var(--c-sys-color-status-info)`            | `background`, `border-color`    |
| `--c-upload-status-primary-color`         | `var(--c-sys-color-action-primary)`         | `background`, `border-color`    |
| `--c-upload-status-secondary-color`       | `var(--c-sys-color-content-secondary)`      | `background`, `border-color`    |
| `--c-upload-status-success-color`         | `var(--c-sys-color-status-success)`         | `background`, `border-color`    |
| `--c-upload-status-tertiary-color`        | `var(--c-sys-color-content-tertiary)`       | `background`, `border-color`    |
| `--c-upload-status-warning-color`         | `var(--c-sys-color-status-warning)`         | `background`, `border-color`    |
| `--c-upload-text-color`                   | `var(--c-sys-color-content-primary)`        | `color`                         |
| `--c-upload-thumb-size`                   | `var(--c-sys-control-height-lg)`            | `height`, `width`               |
| `--c-upload-trigger-draggable-min-height` | `calc(var(--c-sys-control-height-md) * 2)`  | `min-height`                    |
| `--c-upload-trigger-min-height`           | `var(--c-sys-control-height-md)`            | `min-height`                    |
| `--c-upload-trigger-padding-horizontal`   | `var(--c-sys-space-6)`                      | `padding-inline`                |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-upload-action-size: var(--c-sys-control-touch-target);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
