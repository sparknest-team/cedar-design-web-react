Render layout-matching placeholder shapes while content is loading.

## Basic examples

### Basic usage

Toggle loading to switch between placeholders and content.

<demo src="./__demos__/SkeletonBasic.en-US.tsx"></demo>

## Content and presentation

### Skeleton content shapes

Compare title, avatar, card, and row placeholders.

<demo src="./__demos__/SkeletonShapes.en-US.tsx"></demo>

### Animation

Toggle animation. Built-in placeholders stay visible when the system reduces motion.

<demo src="./__demos__/SkeletonAnimation.en-US.tsx"></demo>

### Fullscreen

The example clears loading after two seconds. Fullscreen uses fixed positioning, so a transformed ancestor can constrain its coverage.

<demo src="./__demos__/SkeletonFullscreen.en-US.tsx"></demo>

## Customization and slots

### Custom Template

Compose a custom placeholder via the `template` prop using `Skeleton.Shape` and `Skeleton.Line`.

<demo src="./__demos__/SkeletonDemo.en-US.tsx"></demo>
