## Basic examples

### Basic Usage

Icons inherit the surrounding text size and color. Set `size={40}` for a fixed 40px icon.

<demo src="./__demos__/IconBasic.en-US.tsx"></demo>

## Appearance and states

### Icon size and color

Compare size and color independently of rotation, animation and click handling.

<demo src="./__demos__/IconAppearance.en-US.tsx"></demo>

## Content and presentation

### Rotate and Spin

Use `rotate` for a static angle and `spin` for continuous rotation; they can be combined.

<demo src="./__demos__/IconMotion.en-US.tsx"></demo>

### All Icons

Both libraries use the same canonical names. Click a card to copy a standalone on-demand import example.

<demo src="./__demos__/IconCatalogDemo.en-US.tsx"></demo>

## Customization and slots

### Custom Icon

Pass custom SVG artwork as children so size and color stay managed by Icon; turning off custom artwork reveals the current registered icon immediately.

<demo src="./__demos__/IconCustom.en-US.tsx"></demo>

### IconPark Custom Project Symbols

Wrap an SVG `<use>` reference inside Icon. This example inlines the `<symbol>` definition so the copied snippet runs standalone.

<demo src="./__demos__/IconSymbols.en-US.tsx"></demo>

## Interaction and control

### Click Event

<demo src="./__demos__/IconButtonDemo.en-US.tsx"></demo>

### Dynamic Name

<demo src="./__demos__/IconDemo.en-US.tsx"></demo>

## Lifecycle and edge cases

### Name Changes and Lifecycle

This example uses React 19.2 Activity. Change the name while hidden and reveal the latest icon. Unregistered names render no glyph.

<demo src="./__demos__/IconLifecycle.en-US.tsx"></demo>

## Additional examples

### DOM click boundary

Try both controls and compare their click counts.

<demo src="./__demos__/IconClickBoundary.en-US.tsx"></demo>
