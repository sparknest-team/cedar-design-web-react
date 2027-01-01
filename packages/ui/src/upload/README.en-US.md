# Upload

Import Upload from `@cedar-design/ui-react/upload` and its styles from `@cedar-design/ui-react/upload/style`. Use `value` and `onChange` to control the file list, or use `defaultValue` for its initial contents.

The expense attachment example accepts up to three PDFs or images. With `autoUpload={false}`, users can review selected files before the instance's `submit` method starts an upload. Provide a `request(file, { signal, onProgress })` Promise executor for transport. Set `readPretty` to display the attached file names.

The upload area shows a busy indicator while asynchronous `beforeChoose`, `beforeAdd`, `beforeRead`, `beforeUpload`, or `beforeRemove` callbacks are pending. To ask for confirmation before removal, return a promise from `beforeRemove` and resolve it with `false` when the user chooses to keep the attachment.

Set `editMode="click"` or `editMode="dblclick"` to open the attachment editor, or inherit the edit mode from Form. Adding, removing, or clearing files updates the draft until confirmation. Confirm is disabled during file preparation and validation. Cancel discards the draft.

List thumbnails prefer `thumbnailUrl` (falling back to `url`), whereas `ImagePreviewGroup` prefers full `url` first (falling back to `thumbnailUrl`) and forwards `previewProps`. For private storage or extensionless ID-only records, use `resolveUrl(file, { action })` for on-demand signing and single 403 refresh: extensionless items probe as images by default in `picture` / `picture-card` (falling back on error), or set `file.isImage` / component `isImage` explicitly; non-images like PDFs preview in a new tab, cross-origin downloads without `Content-Disposition: attachment` can fetch a `Blob` and return `false` in `beforeDownload`, and `onPreview` / `onDownload` provide lossless analytics.

While the editor is open, the instance method `getFiles()` reads the draft. After it closes, `getFiles()` reads the saved list. With a controlled `value`, the parent can accept the proposed files, rename them, or keep the previous list.

You can save instance methods while the same Upload stays mounted. After you reopen the editor, a saved `remove(file)` acts on the new draft. A pending removal approval from a closed editor leaves the saved list and the reopened draft intact.

With automatic uploads enabled, call the instance method `abort(file)` inside `onRead(file)` to hold that file. Other files in the selection continue uploading. Call `submit(file)` later to send the held file.

## Complete examples

- [Expense attachments](__demos__/UploadDemo.en-US.tsx)
- [Edit expense documents](__demos__/UploadEditorDemo.en-US.tsx)
- [Confirm receipt removal](__demos__/UploadGuardDemo.en-US.tsx)

## Clipboard and controlled uploads

Pass clipboard files to `useUploader.addFiles()`. Plain text keeps its native paste behavior. In controlled mode, automatic uploads start once the parent accepts the proposal. Removing, resetting or unmounting releases local URLs from unaccepted proposals. The original request stays active until its replacement is accepted. [Open the bilingual examples](#components/upload)

## Hiding and retrying uploads

Hiding the upload with `Activity` in React 19.2 aborts in-flight requests. Interrupted files can be retried when the area becomes visible again. Stale results cannot overwrite a new attempt. The component preserves file status updates from the owner. [Open the bilingual example](#components/upload)

## Choosing and dropping files

The file chooser and drop zone filter files with `accept` before calling `beforeAdd`. If the async hook fails, `onRejected` reports both the initial file-type rejections and the hook rejections. Files submitted through `addFiles` can still be converted by `beforeAdd` before `accept` is applied. [Expense attachment example](__demos__/UploadDemo.en-US.tsx)

See [all examples](EXAMPLES.en-US.md) for file selection, replacement, preview, controlled queues and confirmation.

[API reference](API.en-US.md)
