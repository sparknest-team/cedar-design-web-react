Present a sequence of slides that users can navigate manually or play automatically. Slide numbers are 1-based, supporting uncontrolled initialization via `defaultValue` or controlled state via `value` and `onValueChange`.

The `autoPlay` interval controls the playback cadence rather than CSS transition duration: disabled by default, `true` uses a `3000ms` interval, and a number or `{ interval, hoverToPause }` object customizes timing while pausing on hover, focus within, or hidden visibility. Hiding via React `Activity` or unmounting cancels pending timers and disables imperative `next` / `prev` / `to`, keyboard, and wheel navigation until reactivated.

## Basic examples

### Basic usage

<demo src="./__demos__/Basic.en-US.tsx"></demo>

## Direction and layout

### Vertical

Control the sliding axis with `orientation` (`horizontal` or `vertical`).

<demo src="./__demos__/Vertical.en-US.tsx"></demo>

### Multi Slides

Configure multiple visible slides and spacing with `slidesPerView={2.5}`, `spaceBetween={10}`, `value={current}`, and `loop={loop}`.

<demo src="./__demos__/MultiSlides.en-US.tsx"></demo>

### Centered Slides

Center the active slide while keeping adjacent slides partially visible with `slidesPerView={1.5}`, `spaceBetween={10}`, and `centeredSlides`.

<demo src="./__demos__/CenteredSlides.en-US.tsx"></demo>

### Auto Sized

Set `slidesPerView="auto"` to size items from their own widths while keeping the active card centered across resizing, reordering, and item updates.

<demo src="./__demos__/AutoSized.en-US.tsx"></demo>

## Navigation and effects

### Navigation

Compare `showArrow="always"` and `showArrow="hover"` arrow visibility modes.

<demo src="./__demos__/Navigation.en-US.tsx"></demo>

### Indicator style and position

All indicator presets share the same three local slides and active-slide `value`. Clicking an indicator or navigation arrow in any specimen updates every specimen across `dot`, `line`, `slider`, `top`, and `outer`.

<demo src="./__demos__/IndicatorComparison.en-US.tsx"></demo>

### Transition effects

Change adjacent slides to compare `fade` and `card` effects independently of autoplay and input methods.

<demo src="./__demos__/EffectComparison.en-US.tsx"></demo>

### Custom Indicator

Customize pagination indicators with `renderIndicator` and jump directly via `to`.

<demo src="./__demos__/CustomIndicator.en-US.tsx"></demo>

## Playback and interaction

### Forbid Loop

Set `loop={false}` to disable wraparound looping at the first and last slides.

<demo src="./__demos__/ForbidLoop.en-US.tsx"></demo>

### Autoplay

Enable automatic playback with `autoPlay`, passing `true` for the default 3000ms interval or a number in milliseconds.

<demo src="./__demos__/Autoplay.en-US.tsx"></demo>

### Auto Play Hover

Pass `autoPlay={{ interval: 2000, hoverToPause: true }}` to pause automatic playback while hovering.

<demo src="./__demos__/AutoPlayHover.en-US.tsx"></demo>

### Trigger

Set `trigger="hover"` to activate indicators on pointer hover.

<demo src="./__demos__/Trigger.en-US.tsx"></demo>

### Mousewheel

Enable mousewheel slide navigation over the carousel viewport with `mousewheel`.

<demo src="./__demos__/Mousewheel.en-US.tsx"></demo>

### Keyboard

Enable scoped arrow-key and `Home` / `End` navigation with `keyboard`.

<demo src="./__demos__/Keyboard.en-US.tsx"></demo>

### Change Event

Listen to slide transitions with `onChange`.

<demo src="./__demos__/ChangeEvent.en-US.tsx"></demo>

### Controlled

Control the active slide with `value` and `onValueChange`.

<demo src="./__demos__/Controlled.en-US.tsx"></demo>

### Interactive Content

Inputs inside slides keep native editing and text selection while dragging the slide background or focusing the carousel container navigates between slides.

<demo src="./__demos__/InteractiveContent.en-US.tsx"></demo>

## Lifecycle

### Scheduler Lifecycle

Suspend or unmount the carousel with React `Activity` during autoplay or transition settlement; restoring starts a fresh interval without replaying stale work.

<demo src="./__demos__/SchedulerLifecycle.en-US.tsx"></demo>
