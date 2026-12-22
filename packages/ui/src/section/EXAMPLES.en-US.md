Group a heading, description, actions, and content in a page, drawer, or card. Outside forms, the parent layout controls section spacing. Inside `Form`, `Section` spans all grid columns, adjusts field spacing, and wraps fields horizontally in `inline` layout.

## Basic examples

### Plain section

Set `variant="plain"` to hide the heading divider line.

<demo src="./__demos__/SectionPlain.en-US.tsx"></demo>

### Section with a line

`heading-line` is the default variant, rendering a decorative line after the heading with header actions placed in `extra`.

<demo src="./__demos__/SectionLine.en-US.tsx"></demo>

### Outlined section with a custom heading

Pass `ReactNode` elements to `title` and `description`. Enable `showMarker` to add an accent marker and set the HTML heading level with `headingLevel`.

<demo src="./__demos__/SectionDemo.en-US.tsx"></demo>

### Grouping inline form fields

Inside `Form`, fields inside `Section` inherit the `inline` layout and wrap when space is limited. Pass `showMarker` explicitly to display the heading marker.

<demo src="./__demos__/SectionInlineForm.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

### Section size, heading and content

`size` controls spacing and `headingLevel` sets the rendered `h1`–`h6` element (`h4` by default). Toggle the heading, description, and body independently, or switch variants, statuses, and marker placement; an empty body string keeps the container, while omitting children removes the body container and its spacing.

<demo src="./__demos__/SectionSizes.en-US.tsx"></demo>
