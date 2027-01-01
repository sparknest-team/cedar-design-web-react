Navigate between sections using a hierarchy of menu items declared via `options`, with support for vertical expansion, horizontal dropdowns, overflow collection, and standalone `NavMenu.Item` triggers.

## Basic examples

### Basic usage

#### Vertical navigation

Declare a navigation hierarchy with options and manage the active page through value and onChange.

<demo src="./__demos__/NavMenuDemo.en-US.tsx"></demo>

#### Horizontal navigation

Switch to horizontal mode so nested branches open inside dropdown popups.

<demo src="./__demos__/HorizontalSubmenus.en-US.tsx"></demo>

## Appearance and layout

### Size

#### Menu sizes

Compare menu height and typography across xs, sm, md, lg, and xl sizes.

<demo src="./__demos__/NavigationSizing.en-US.tsx"></demo>

## Hierarchy and responsive layout

### Sub Menu

#### Multi-level menu and accordion

Automatically expand ancestors of a deeply selected item while accordion keeps at most one sibling branch open per level.

<demo src="./__demos__/AccordionSubMenu.en-US.tsx"></demo>

#### Collapsed menu

Toggle collapsed from an external button so top-level icons remain visible and branches open in popups.

<demo src="./__demos__/CollapsedProjectNavigation.en-US.tsx"></demo>

#### Horizontal overflow

Resize the container to collect trailing items into More while preserving selection and keyboard navigation.

<demo src="./__demos__/NavMenuOverflowDemo.en-US.tsx"></demo>

## Entries and panels

### Items Horizontal

#### Horizontal filter bar

Combine a standard dropdown for Category, a full-width horizontal options bar for Region, and a full-viewport custom filter panel.

<demo src="./__demos__/NavMenuItemDemo.en-US.tsx"></demo>

#### Vertical workspace

Share a single active highlight across named page triggers while managing project selection and a right-hand full-height filter panel independently.

<demo src="./__demos__/VerticalItems.en-US.tsx"></demo>

#### Entry state and visual emphasis

Compare application active state, panel open state, and visual highlight overrides across numeric zero, empty string, cleared, and unmatched values.

<demo src="./__demos__/EntryState.en-US.tsx"></demo>

#### Shared active entry titles

Coordinate mutually exclusive highlight across named entries via activeItem while comparing automatic, fixed, and manually applied titles.

<demo src="./__demos__/ItemLabelShared.en-US.tsx"></demo>

#### Independent active filter entries

Unnamed entries maintain their own values, titles, and highlights simultaneously while opening at most one panel at a time.

<demo src="./__demos__/ItemLabelIndependent.en-US.tsx"></demo>

## Data and state control

### Controlled

#### Controlled selection and expansion

Change callbacks express requests only; toggle update acceptance to observe controlled selection and branch expansion.

<demo src="./__demos__/ControlProjectNavigation.en-US.tsx"></demo>

#### Controlled entry and disabled state

Control selected value and open state on an individual NavMenuItem alongside a disabled entry.

<demo src="./__demos__/ControlledMenuItem.en-US.tsx"></demo>

#### Panel state and closing

Keep internal form drafts mounted by default, opt into unmountOnClose to recreate content after closing, and close active panels via the root ref.

<demo src="./__demos__/PanelContentLifetime.en-US.tsx"></demo>

#### Field mapping and disabled menu

Map id, name, items, and unavailable with fieldNames while demonstrating groups, dividers, hidden entries, and whole-menu disabled state.

<demo src="./__demos__/MappedNavigation.en-US.tsx"></demo>

#### Custom node content

Customize nodes with renderLabel, renderExtra, and option icons while keeping hierarchy managed by options.

<demo src="./__demos__/CustomNodeContent.en-US.tsx"></demo>
