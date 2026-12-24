Show the current stage in a sequence of steps.

## Basic examples

### Basic usage

Switch the current step between waiting, in progress, finished, and error.

<demo src="./__demos__/StepsBasic.en-US.tsx"></demo>

## Appearance and states

### Appearance Lab

Compare sizes and the current status with the same steps.

<demo src="./__demos__/StepsAppearance.en-US.tsx"></demo>

### Step types and states

Compare the same progress across four appearances.

<demo src="./__demos__/StepsDemo.en-US.tsx"></demo>

## Layout and arrangement

### Content Placement

Place the content beside or below its node via `contentPlacement`.

<demo src="./__demos__/StepsContentPlacement.en-US.tsx"></demo>

### Vertical

Use Previous and Next or click steps to move through the vertical flow.

<demo src="./__demos__/StepsVertical.en-US.tsx"></demo>

## Content and presentation

### Description

Separate the steps from the current stage content below.

<demo src="./__demos__/StepsDescriptions.en-US.tsx"></demo>

### Line Less

Hide connectors with `showLine={false}` while switching the current status.

<demo src="./__demos__/StepsWithoutLines.en-US.tsx"></demo>

## Customization and slots

### Custom Icon

Customize step node icons via the `icon` prop.

<demo src="./__demos__/StepsCustomNodes.en-US.tsx"></demo>

## Interaction and control

### Changeable

Enable `changeable` to select a step by clicking, or use Back and Next to update `modelValue`.

<demo src="./__demos__/StepsControlledNavigation.en-US.tsx"></demo>
