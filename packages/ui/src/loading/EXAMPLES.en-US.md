Show a loading indicator on its own, wrapped around content, or attached as an overlay to an existing container via `LoadingOverlay`.

## Basic examples

### Basic usage

Display a standalone loading indicator and tip text announced through a status region.

<demo src="./__demos__/LoadingBasic.en-US.tsx"></demo>

## Appearance and states

### Loading shape, size and color

Compare the shape (`type`), size (`size`), and color (`color`) of loading indicators while keeping container masks and overlay mounting separate.

<demo src="./__demos__/LoadingAppearance.en-US.tsx"></demo>

## Layout and arrangement

### Wrap

Wrap content inside `Loading` and toggle the loading mask on the introduction card via `loading`.

<demo src="./__demos__/LoadingDemo.en-US.tsx"></demo>

## Content and presentation

### Directive

In React, attach `LoadingOverlay` to an existing container element via `host` while preserving its content structure. Both examples manage their loading state independently in a vertical `Space`, so closing one does not affect the other mask.

<demo src="./__demos__/OverlayDemo.en-US.tsx"></demo>
