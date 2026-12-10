## Basic examples

### Overflow actions

<demo src="__demos__/MenuDemo.en-US.tsx"></demo>

## Appearance and states

### Disabled state

<demo src="__demos__/DisabledMenuActions.en-US.tsx"></demo>

## Options and hierarchy

### Groups, submenus and option content

<demo src="__demos__/FileActionGroups.en-US.tsx"></demo>

### Selection and visual emphasis

<demo src="__demos__/RenderActiveMenuChoice.en-US.tsx"></demo>

### Option values

<demo src="__demos__/FalsyMenuValues.en-US.tsx"></demo>

## Triggers and positioning

### Context menu

<demo src="__demos__/ContextFileActions.en-US.tsx"></demo>

### With SplitButton

<demo src="__demos__/MenuWithSplitAction.en-US.tsx"></demo>

### Trigger

<demo src="__demos__/ChooseMenuTrigger.en-US.tsx"></demo>

### Placement

<demo src="__demos__/PlaceFileMenu.en-US.tsx"></demo>

### Positioning strategy

<demo src="__demos__/FixedFileMenu.en-US.tsx"></demo>

### Popup max height

<demo src="__demos__/NestedMenuHeight.en-US.tsx"></demo>

### Switching triggers

<demo src="__demos__/SwitchMenuReference.en-US.tsx"></demo>

## State and content customization

### Selected value and select event

<demo src="__demos__/SelectedFileFormat.en-US.tsx"></demo>

### Controlled open state

<demo src="__demos__/ControlledFileMenu.en-US.tsx"></demo>

### Footer

Save the menu instance before opening File actions. Read its open state in the footer, then close the menu and read its state again with the external button.

<demo src="__demos__/FileMenuFooter.en-US.tsx"></demo>

### Cancel a menu selection

Open the menu and try to archive. The option stays available until the action is allowed. Then selecting it updates the model and closes the menu.

<demo src="./__demos__/MenuSelectionGuard.en-US.tsx"></demo>
