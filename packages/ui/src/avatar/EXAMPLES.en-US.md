Represent a person or entity with an image, text, icon, or avatar group.

## Basic examples

### Basic usage

Avatars default to a circle at the standard size. Pass text initials or an icon via `children`, or provide an image with `imageUrl`.

<demo src="./__demos__/AvatarBasics.en-US.tsx"></demo>

## Appearance and states

### Size and shape comparison

Compare space occupied across sizes alongside circular and square boundaries.

<demo src="./__demos__/AvatarShapeSizes.en-US.tsx"></demo>

### Style

Set the background with `color` and configure outlines with `bordered` and `borderColor`.

<demo src="./__demos__/AvatarColors.en-US.tsx"></demo>

### Hoverable

Enable `hoverable` to scale the avatar on pointer hover, either standalone or inside an avatar group.

<demo src="./__demos__/AvatarHoverFeedback.en-US.tsx"></demo>

## Layout and arrangement

### Group direction and overflow

Compare horizontal and vertical groups, `maxCount` limits, stacking order, and overflow popovers.

<demo src="./__demos__/AvatarGroupLayout.en-US.tsx"></demo>

## Content and presentation

### Auto Fix

Long text scales down automatically to fit the avatar width by default; set `autoFixFontSize={false}` to keep the original font size.

<demo src="./__demos__/AvatarAutoFit.en-US.tsx"></demo>

### Image

Set an image with `imageUrl` and `alt`, or render a custom image element inside `children`.

<demo src="./__demos__/AvatarImageSources.en-US.tsx"></demo>

### Fit

Use `objectFit` to control how an image fills the avatar box.

<demo src="./__demos__/AvatarObjectFit.en-US.tsx"></demo>

### Fallback

Configure lazy loading and placeholders with `lazy` and `loading`, and provide fallback images or custom nodes via `error` or `errorContent`.

<demo src="./__demos__/ProfileImageFallbackDemo.en-US.tsx"></demo>

## Interaction and control

### Trigger

Supply an action indicator with `triggerIcon`, presented either as a corner button (`button`) or hover overlay (`overlay`) via `triggerType`.

<demo src="./__demos__/AvatarDemo.en-US.tsx"></demo>
