## Basic examples

### Basic Usage

A name resolves against components explicitly registered with the current IconProvider.

<demo src="./__demos__/IconBasic.en-US.tsx"></demo>

## Appearance and states

### Icon size and color

<demo src="./__demos__/IconAppearance.en-US.tsx"></demo>

## Content and presentation

### Rotate Spin

Import the motion stylesheet from the icon package for standalone SVGs. Continuous rotation respects reduced motion.

<demo src="./__demos__/IconMotion.en-US.tsx"></demo>

### Catalog

<demo src="./__demos__/IconCatalogDemo.en-US.tsx"></demo>

## Customization and slots

### Custom

Turn off custom artwork to reveal the current registered icon immediately.

<demo src="./__demos__/IconCustom.en-US.tsx"></demo>

### IconPark custom projects

Use Icon to wrap an SVG that references a symbol. The symbol is inline so the example runs when copied.

<demo src="./__demos__/IconSymbols.en-US.tsx"></demo>

## Interaction and control

### Click

<demo src="./__demos__/IconButtonDemo.en-US.tsx"></demo>

### Dynamic Name

<demo src="./__demos__/IconDemo.en-US.tsx"></demo>

## Lifecycle and edge cases

### Lifecycle

This example uses React 19.2 Activity. Change the name while hidden and reveal the latest icon. Unregistered names render no glyph.

<demo src="./__demos__/IconLifecycle.en-US.tsx"></demo>

## Additional examples

### DOM click boundary

Try both controls and compare their click counts.

<demo src="./__demos__/IconClickBoundary.en-US.tsx"></demo>
