The back button only invokes `onBack`; it does not navigate or call browser history. The demos show a Message notification. Handle the destination in your application. The native button supports click, Enter and Space.

Displays the current page title, context and related actions. Use `className` / `style` for application-specific positioning and backgrounds.

## Basic examples

### Basic usage

Use Back, Follow, or Create task to see feedback for each action.

<demo src="./__demos__/PageHeaderDemo.en-US.tsx"></demo>

## Content and presentation

### Breadcrumbs and transparent surfaces

Place breadcrumbs above the heading and let the surrounding container provide the surface.

<demo src="./__demos__/PageHeaderSurface.en-US.tsx"></demo>

### Complete structure

View the project owner, team and statistics, then use the project actions.

<demo src="./__demos__/PageHeaderComplete.en-US.tsx"></demo>
