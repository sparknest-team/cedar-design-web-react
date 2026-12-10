## Basic examples

### Basic usage

Switch between click and context menu to compare element and pointer anchoring.

<demo src="./__demos__/TriggerDemo.en-US.tsx"></demo>

## Layout and arrangement

### Placement

Choose placement and arrow, and inspect start and end in RTL.

<demo src="./__demos__/TriggerPlacement.en-US.tsx"></demo>

## Interaction and control

### Controlled

Choose whether to accept close requests and use the instance to close the popup.

<demo src="./__demos__/TriggerControlled.en-US.tsx"></demo>

## Additional examples

### Observe a reference size change

Change the reference width. The popup follows the new width and the counter records the size notification.

<demo src="./__demos__/TriggerReferenceResize.en-US.tsx"></demo>

### Keep focus when moving a popup

Focus Edit note to open the popup. Edit the text and press Alt+Down Arrow to move it between containers. Focus and the draft stay in place. Focus Leave the editor to close the popup.

<demo src="./__demos__/TriggerFocusMove.en-US.tsx"></demo>

### Switch and focus the reference

Read and focus the new reference in the same event handler that updates it. Resetting restores the original trigger element.

<demo src="./__demos__/TriggerRetarget.en-US.tsx"></demo>
