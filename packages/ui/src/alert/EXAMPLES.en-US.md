The five variants are `default` (filled), `standard` (tinted with a subtle border), `text`, `outline`, and `tonal` (tinted without a border).

Use alerts to display status messages and important information that require attention.

## Basic examples

### Basic usage

Display concise alert messages for information that needs attention.

<demo src="./__demos__/AlertBasic.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Use `status="default"` for a neutral alert. Standard, tonal, and outline alerts use primary text for the title and secondary text for the body. Filled alerts use light text, and text alerts use the status color. Status icons and outline borders use accent colors.

Choose an axis to compare its available values while keeping the other settings and content unchanged.

<demo src="./__demos__/AlertAppearanceDemo.en-US.tsx"></demo>

## Content and presentation

### Title, alignment and banners

Compare title hierarchy (`title`), centered content (`center`), and page-wide banners (`banner`). Actions and dismiss behavior have separate examples.

<demo src="./__demos__/AlertContent.en-US.tsx"></demo>

### Show Icon

Every status shows an icon by default. Pass `icon` to replace it or `showIcon={false}` to hide it.

<demo src="./__demos__/AlertWithoutIcon.en-US.tsx"></demo>

### Action

Pass custom action controls via the `action` prop.

<demo src="./__demos__/AlertAction.en-US.tsx"></demo>

## Customization and slots

### Custom Icon

Supply a custom leading icon via the `icon` prop.

<demo src="./__demos__/AlertIcon.en-US.tsx"></demo>

## Interaction and control

### Dismiss controls and custom icons

Enable `closable` for the default close control or pass `closeIcon` to replace its graphic. The close control supports click, Space, and Enter activation, firing `onClose` once and `onClosed` after the leave transition finishes, while deriving its accessible name from the `common.close` locale key.

<demo src="./__demos__/AlertDismiss.en-US.tsx"></demo>
