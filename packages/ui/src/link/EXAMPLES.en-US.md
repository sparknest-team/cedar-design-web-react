Render styled navigation links with semantic colors, underline policies, and loading or disabled states.

## Basic examples

### Basic usage

Basic usage of Link.

<demo src="./__demos__/LinkDemo.en-US.tsx"></demo>

## Appearance and states

### Link sizes and semantic colors

Compare five sizes and eight semantic colors independently of navigation, disabled interception, and loading.

<demo src="./__demos__/LinkAppearance.en-US.tsx"></demo>

### Link Mode

Provide `href` for a navigable link; pair `target="_blank"` with `rel="noopener noreferrer"`.

<demo src="./__demos__/LinkNativeAttributes.en-US.tsx"></demo>

### Link Underline

Configure persistent, hover-only, or hidden underlines via `underline`.

<demo src="./__demos__/LinkUnderlineModes.en-US.tsx"></demo>

### Link Disabled

Disabled links do not navigate or fire click callbacks.

<demo src="./__demos__/LinkDisabledNavigation.en-US.tsx"></demo>

### Hoverable

Enable `hoverable` to add padded hover/active backgrounds without changing underline behavior; keyboard focus uses `:focus-visible`.

<demo src="./__demos__/LinkHoverBackground.en-US.tsx"></demo>

## Content and presentation

### Link Icon

Set `icon` to `true` for the built-in link icon, or pass a custom icon element.

<demo src="./__demos__/LinkDecorativeIcons.en-US.tsx"></demo>

## Interaction and control

### Link Loading

Set `loading` to display a spinner and block navigation; activate once to prepare the report and again to download it natively.

<demo src="./__demos__/LinkReportDownload.en-US.tsx"></demo>
