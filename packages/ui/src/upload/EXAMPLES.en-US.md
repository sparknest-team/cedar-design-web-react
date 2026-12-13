## Basic examples

### Basic usage

<demo src="./__demos__/Basic.en-US.tsx"></demo>

### List types

<demo src="./__demos__/ListTypes.en-US.tsx"></demo>

### Upload trigger position

<demo src="./__demos__/TriggerPosition.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

<demo src="__demos__/Appearance.en-US.tsx"></demo>

## Selection and validation

### Drag and drop

<demo src="./__demos__/DragAndDrop.en-US.tsx"></demo>

### File validation

Accepts up to three images of 2 MiB each.

<demo src="./__demos__/Validation.en-US.tsx"></demo>

### Single file and replacement

Replacement remains available at the file limit. An accepted replacement keeps the original list position.

<demo src="./__demos__/Replacement.en-US.tsx"></demo>

### Select a directory

<demo src="./__demos__/Directory.en-US.tsx"></demo>

## Preview and states

### Image and video preview

Choose an image or video. Open the preview from the file list.

<demo src="./__demos__/Media.en-US.tsx"></demo>

### Readonly, disabled and reading mode

In read-only mode, the sample file can still be downloaded. Switch to Disabled to verify that the download action is unavailable.

<demo src="./__demos__/States.en-US.tsx"></demo>

### Custom trigger and preview

<demo src="./__demos__/CustomSurface.en-US.tsx"></demo>

## Upload workflow

### Manual upload, progress and retry

Choose files or add a sample, then start the upload. Cancel a transfer or simulate a failure on the first attempt and retry.

<demo src="./__demos__/Manual.en-US.tsx"></demo>

### Confirm before removing

<demo src="./__demos__/ConfirmRemove.en-US.tsx"></demo>

### Externally managed upload state

<demo src="./__demos__/ExternalQueue.en-US.tsx"></demo>

## Composed examples

### External upload button

<demo src="./__demos__/ExternalTrigger.en-US.tsx"></demo>

### Upload in a Dialog

<demo src="./__demos__/DialogUpload.en-US.tsx"></demo>

### Paste clipboard images

<demo src="./__demos__/ClipboardImages.en-US.tsx"></demo>

## Additional examples

### Approve after accept filtering

<demo src="./__demos__/InvoiceIntake.en-US.tsx"></demo>

### Review attachment count

<demo src="./__demos__/UploadDemo.en-US.tsx"></demo>

### Upload trigger with portaled help

Click the separate help text, then activate the upload trigger. Only the upload trigger asks for approval to open the file picker.

<demo src="./__demos__/UploadPortaledHelp.en-US.tsx"></demo>

### Cancel and retry after hiding

<demo src="./__demos__/UploadPauseAndRetry.en-US.tsx"></demo>

### Asynchronous removal guard

<demo src="./__demos__/UploadGuardDemo.en-US.tsx"></demo>

### Replace an attachment during removal confirmation

Request removal of the draft, replace it with the final manifest, and request removal again. Approve the draft’s request first, then approve the final manifest’s request.

<demo src="./__demos__/ReplacePendingRemoval.en-US.tsx"></demo>

### Accept or discard an upload proposal

A file is submitted once the application accepts it. Discarding the proposal preserves the accepted list.

<demo src="./__demos__/StagedUpload.en-US.tsx"></demo>

### Save and cancel attachment drafts

Confirm to save the draft or cancel to keep the saved list.

<demo src="./__demos__/UploadEditorDemo.en-US.tsx"></demo>

### Preview the requested image

Open the green image and navigate to the blue image in the gallery. Open the external orange image to see it on its own.

<demo src="./__demos__/UploadExactPreview.en-US.tsx"></demo>

### Resume a local image

This example uses React 19.2. Add a local image, hide the attachment area and show it again. Open the same image in the preview, then remove it from the list to release its local URL.

<demo src="./__demos__/UploadRetainedLocalImage.en-US.tsx"></demo>
