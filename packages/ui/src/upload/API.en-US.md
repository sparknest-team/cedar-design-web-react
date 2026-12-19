## Upload API

Import `Upload`, `UploadProps`, `UploadInstance`, `useUploader`, and related public types (`UploadFileItem`, `UploadStatus`, `UploadListType`, `UploadImageFit`, `UploadResolveType`, `UploadRejectedFile`, `UploadRequestOptions`, `UploadCustomRequest`, `UploadUseUploaderOptions`, etc.) from `@cedar-design/ui-react/upload`. The stylesheet is `@cedar-design/ui-react/upload/style`.

`useUploader(options: UploadUseUploaderOptions)` is also exported as a headless queue and upload transport hook.

### File Selection and Queue Validation Props

When a controlled attachment keeps its `uid` and receives a new `File` or `URL`, it can request removal independently; an approval from `beforeRemove` for the previous attachment no longer affects the current item.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `UploadFileItem[] \| null` | `-` | Controlled file queue as `UploadFileItem` records; each item carries a stable `uid`, `status`, and `percent`. |
| `defaultValue` | `UploadFileItem[]` | `[]` | Initial file queue in uncontrolled mode. |
| `accept` | `string` | `-` | Accepted file types (MIME types or file extensions). |
| `multiple` | `boolean` | `false` | Allow selecting multiple files at once. |
| `directory` | `boolean` | `false` | Enable directory selection on the native file input. |
| `capture` | `boolean \| 'user' \| 'environment'` | `-` | Media capture attribute forwarded to the native file input (`UploadCapture`). |
| `draggable` | `boolean` | `false` | Enable drag-and-drop file intake; drag feedback (`dragOver`) stays active when crossing descendants of the same drop zone, clears when the trigger becomes unavailable, and nested drops are handled by the closest enabled drop zone under the pointer. |
| `reupload` | `boolean` | `false` | Allow re-selecting a file to replace an existing queue entry. |
| `maxFiles` | `number` | `-` | Maximum number of queued files; excess files report `onExceed` and `onRejected` (`'max-files'`). |
| `maxFileSize` | `number` | `-` | Maximum individual file size in bytes. |
| `maxTotalSize` | `number` | `-` | Maximum combined queue size in bytes. |
| `beforeAdd` | `(files: File[]) => File[] \| Promise<File[]>` | `-` | Intercept batch additions and return the adjusted `File` array. |
| `beforeRead` | `(file: File) => boolean \| File \| Promise<boolean \| File>` | `-` | Guard individual file reading (`UploadBeforeRead`); return `false` to reject or return a replacement `File`. |
| `beforeUpload` | `(file: UploadFileItem) => boolean \| File \| Blob \| Promise<boolean \| File \| Blob>` | `-` | Guard upload dispatch (`UploadBeforeUpload`); return `false` to cancel sending or return a replacement `File` / `Blob`. |
| `beforeRemove` | `(file: UploadFileItem, fileList: UploadFileItem[]) => boolean \| Promise<boolean>` | `-` | Guard removal (`UploadBeforeRemove`); return `false` or reject to keep the file. |
| `requestChoose` | `(chooseFile: () => Promise<void>, event: Event) => void \| Promise<void>` | `-` | Intercept trigger clicks before opening the native picker (`UploadRequestChoose`), calling `chooseFile()` when ready. |

### Transport, Preview, and Field Editing Props

Automatic submission begins after the selected files have reported `onRead`. If the field becomes `disabled` or `readOnly` during an upload, active requests can still update the queue, while `onProgress`, `onSuccess`, and `onError` are suppressed while locked. A disabled field cancels download link activation, whereas read-only fields can still download files. Local object URLs (`object-url`) remain usable while an accepted file or an open preview still references them.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `autoUpload` | `boolean` | `true` | Automatically start uploading files after `onRead` has been reported. |
| `action` | `string` | `-` | Target endpoint URL for the default XHR request. |
| `method` | `string` | `'post'` | HTTP method for the default upload request. |
| `name` | `string \| ((file: UploadFileItem) => string)` | `'file'` | Multipart form field name, resolved statically or per file. |
| `headers` | `UploadHeaders` | `-` | Request headers object or per-file sync/async resolver function. |
| `data` | `UploadData` | `-` | Extra form payload fields or per-file sync/async resolver function. |
| `withCredentials` | `boolean` | `false` | Send cross-site credentials (cookies) on default XHR requests. |
| `isSuccessResponse` | `(xhr: XMLHttpRequest, file: UploadFileItem) => boolean` | `-` | Custom predicate deciding whether a completed XHR response succeeded (`UploadIsSuccessResponse`). |
| `customRequest` | `(options: UploadRequestOptions) => UploadRequest \| Promise<UploadRequest \| void> \| void` | `-` | Replace default transport (`UploadCustomRequest`) and optionally return an `{ abort() }` handle. If `abort()` synchronously replaces a controlled queue entry, the old cancel or remove operation leaves the replacement intact. Changing the URL of an entry without a local `File` cancels its previous request and ignores late callbacks. |
| `resolveType` | `'file' \| 'data-url' \| 'object-url'` | `'object-url'` | Strategy for resolving local file URLs (`UploadResolveType`). |
| `createThumbnailUrl` | `(options: UploadThumbnailOptions) => string \| Promise<string \| undefined> \| undefined` | `-` | Custom thumbnail URL generator (`UploadCreateThumbnailUrl`). |
| `listType` | `'text' \| 'picture' \| 'picture-card'` | `'text'` | File list presentation layout (`UploadListType`). |
| `imageFit` | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` | Thumbnail `object-fit` mode (`UploadImageFit`). |
| `triggerPosition` | `'before' \| 'after'` | `'after'` | Position of the upload trigger relative to the file list (`UploadTriggerPosition`). |
| `initialTriggerInteractive` | `boolean` | `false` | Enable interactive attributes on the default trigger prior to client hydration. |
| `preview` | `boolean` | `true` | Enable built-in image and video previewing. |
| `showFileList` | `boolean` | `true` | Render the file queue list. |
| `showUploadButton` | `boolean` | `true` | Render the upload chooser trigger. |
| `showCancelButton` | `boolean` | `true` | Show the cancel button on active uploads. |
| `showRemoveButton` | `boolean` | `true` | Show the remove button on file items. |
| `showRetryButton` | `boolean` | `true` | Show the retry button on failed uploads. |
| `showPreviewButton` | `boolean` | `true` | Show the preview button on previewable items. |
| `showDownloadButton` | `boolean` | `false` | Show the download link control on items with a `url`. |
| `disabled` | `boolean` | `-` | Disable upload and download interactions (inherits from form context when omitted). |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `readOnly` | `boolean` | `-` | Prevent modifying the queue while still allowing preview and download (inherits from form context when omitted). |
| `elevation` | `boolean \| number` | `false` | Elevation shadow level (`true` or `0`–`24`). |
| `ripple` | `boolean` | `true` | Enable ripple feedback on the default trigger button. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing mode: `'direct'` edits in place; `'click'` and `'dblclick'` edit a draft in a popup. Dismissing the deferred editor stops queued chooser, file intake, removal, and upload actions; later actions work normally when the owner keeps a controlled editor open. |
| `open` | `boolean` | `-` | Controlled popup editor visibility in deferred editing modes. |
| `defaultOpen` | `boolean` | `false` | Initial popup editor visibility in uncontrolled deferred editing modes. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Interactive target that opens the popup editor. |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | Mounting target for the popup editor and video preview drawer, or `false` for inline mounting. |
| `placeholder` | `string` | `-` | Placeholder displayed on the popup editor trigger when empty. |
| `beforeCommit` | `CommitGuard<UploadFileItem[] \| null>` | `-` | Commit guard for deferred popup editing. |
| `clearable` | `boolean` | `false` | Show a clear action inside the popup editor. |
| `emptyValue` | `UploadFileItem[] \| null \| (() => UploadFileItem[] \| null)` | `-` | Value produced when clearing in popup editing (defaults to `[]`). |
| `emptyValues` | `readonly unknown[]` | `-` | Custom empty-value set for read presentation and forms. |
| `emptyText` | `string` | `'-'` | Fallback text when empty in `readPretty` or popup trigger summary mode. |
| `readPretty` | `boolean` | `-` | Render a read-only file summary view (inherits from form context when omitted). |
| `className` | `string` | `-` | Additional CSS class name on the root element. |
| `style` | `CSSProperties` | `-` | Inline CSS styles on the root element. |

### Upload Render Props

The default chooser is requested by clicks originating inside the upload trigger. Portaled trigger content can open the picker explicitly by calling the supplied `chooseFile()`.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderTrigger` | `(scope: UploadTriggerSlotProps) => ReactNode` | Customize the file trigger; `scope` supplies `{ chooseFile, dragOver, disabled, describedBy }`. |
| `renderItem` | `(scope: UploadItemSlotProps) => ReactNode` | Customize file list rows; `scope` supplies `{ file, index, remove, retry, abort, replace }`. |
| `renderRemoveButton` | `(scope: UploadItemSlotProps) => ReactNode` | Customize the remove control inside default file rows. |
| `renderRead` | `(scope: { value: UploadFileItem[] \| null; text: string }) => ReactNode` | Render a custom file summary in `readPretty` mode. |

### Upload Event Callbacks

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

### Upload Instance Methods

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

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `uid` | `string` | `-` | Stable unique identifier for the queue entry. |
| `status` | `'ready' \| 'reading' \| 'uploading' \| 'success' \| 'error' \| 'canceled' \| 'removed'` | `-` | Current lifecycle status (`UploadStatus`). |
| `percent` | `number` | `-` | Upload progress percentage (`0`–`100`). |
| `name` | `string` | `-` | File name. |
| `size` | `number` | `-` | File size in bytes. |
| `type` | `string` | `-` | File MIME type. |
| `file` | `File` | `-` | Underlying local `File` instance. |
| `url` | `string` | `-` | Remote file URL or resolved local preview URL. |
| `thumbnailUrl` | `string` | `-` | Resolved or custom thumbnail URL. |
| `duration` | `number` | `-` | Video duration in seconds (omitted when unknown). |
| `fit` | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `-` | Per-item override for thumbnail `object-fit` (`UploadImageFit`). |
| `response` | `unknown` | `-` | Server or custom transport response payload. |
| `error` | `unknown` | `-` | Error payload when `status` is `'error'`. |
