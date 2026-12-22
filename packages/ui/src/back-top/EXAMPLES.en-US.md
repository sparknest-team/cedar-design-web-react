A button that scrolls the page or a specified container back to the top, with native keyboard support.

## Basic examples

### Basic usage

Show the back-to-top button once the scroll offset reaches `visibleHeight`.

<demo src="./__demos__/BackTopDemo.en-US.tsx"></demo>

## Customization and slots

### Custom position

Customize offsets and mounting location with `right`, `bottom`, and `popupContainer`.

<demo src="./__demos__/BackTopPosition.en-US.tsx"></demo>

## Interaction and control

### Switch scroll container

Point `targetContainer` dynamically at the local scroll container to observe and scroll.

<demo src="./__demos__/BackTopSwitch.en-US.tsx"></demo>

### Content and events

Customize button content via `children` and handle activations with `onClick`.

<demo src="./__demos__/BackTopContent.en-US.tsx"></demo>

## Lifecycle and edge cases

### Scheduling Lifecycle

This example uses React 19.2 Activity. Switching targets or deactivating the component during a scroll cancels pending frames, and retained `scrollToTop` commands stay inert while inactive.

<demo src="./__demos__/BackTopLifecycle.en-US.tsx"></demo>
