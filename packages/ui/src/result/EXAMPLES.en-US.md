Present the outcome of an operation and any available next action.

## Basic examples

### Basic usage

Cycle through the six local result statuses or reset back to `info`. `Result` renders only the explicit `status` prop without inferring state from the title text.

<demo src="./__demos__/ResultBasic.en-US.tsx"></demo>

## Content and presentation

### Success, warning and failure

Compare how semantic states (`success`, `warning`, `danger`) affect the icon, title, and actions. HTTP statuses and custom artwork remain separate.

<demo src="./__demos__/ResultOutcomes.en-US.tsx"></demo>

### HTTP result states

Compare permission (`403`), missing-resource (`404`), and server-error (`500`) content, with recovery actions appropriate to each case.

<demo src="./__demos__/ResultHttp.en-US.tsx"></demo>

### All

Combine custom `icon`, `subtitle`, `extra` actions, and supporting troubleshooting details.

<demo src="./__demos__/ResultDemo.en-US.tsx"></demo>

## Customization and slots

### Custom

Pass a custom icon via `icon` and render multiple actions via `extra`.

<demo src="./__demos__/ResultCustom.en-US.tsx"></demo>
