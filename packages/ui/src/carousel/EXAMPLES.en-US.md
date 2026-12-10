## Basic examples

### Basic usage

<demo src="./__demos__/BasicImages.en-US.tsx"></demo>

## Direction and layout

### Vertical carousel

<demo src="./__demos__/VerticalImages.en-US.tsx"></demo>

### Multiple slides per view

<demo src="./__demos__/MultipleSlides.en-US.tsx"></demo>

### Centered slides

<demo src="./__demos__/CenteredSlides.en-US.tsx"></demo>

### Auto-sized slides

<demo src="./__demos__/AutoWidthSlides.en-US.tsx"></demo>

## Navigation and effects

### Navigation arrows

<demo src="./__demos__/NavigationArrows.en-US.tsx"></demo>

### Indicator style and position

<demo src="./__demos__/IndicatorComparison.en-US.tsx"></demo>

### Transition effects

<demo src="./__demos__/EffectComparison.en-US.tsx"></demo>

### Custom indicators

<demo src="./__demos__/PageIndicators.en-US.tsx"></demo>

## Playback and interaction

### Disable looping

<demo src="./__demos__/NonLoopingImages.en-US.tsx"></demo>

### Autoplay

<demo src="./__demos__/PhotoAutoplay.en-US.tsx"></demo>

### Pause on hover

<demo src="./__demos__/HoverPause.en-US.tsx"></demo>

### Hover to select

<demo src="./__demos__/HoverImages.en-US.tsx"></demo>

### Mousewheel navigation

<demo src="./__demos__/WheelImages.en-US.tsx"></demo>

### Keyboard navigation

<demo src="./__demos__/KeyboardImages.en-US.tsx"></demo>

### Slide change events

<demo src="./__demos__/ImageChange.en-US.tsx"></demo>

### Controlled slide

<demo src="./__demos__/ControlledPage.en-US.tsx"></demo>

### Interactive slide content

<demo src="./__demos__/EditableSlides.en-US.tsx"></demo>

## Lifecycle

### Scheduling and visibility

<demo src="./__demos__/PlaybackLifecycle.en-US.tsx"></demo>

### Change the layout while dragging

Drag and keep the pointer pressed until two slides fit in the viewport, then release. The current page stays on page one. Start a fresh drag to navigate.

<demo src="./__demos__/CarouselDragLayout.en-US.tsx"></demo>

### Suspend and replace slides

Suspend the carousel, remove the last slide and resume. Use the saved instance to navigate. An out-of-range destination stops at the last available slide.

<demo src="./__demos__/CarouselSuspension.en-US.tsx"></demo>

## Additional examples

### Trip preview

Use the arrows or keyboard to visit each stop.

<demo src="./__demos__/CarouselDemo.en-US.tsx"></demo>

### Vertical carousel

Use Up and Down or drag vertically to change slides.

<demo src="./__demos__/CarouselVertical.en-US.tsx"></demo>

### Hover to select

Hover over an indicator with the mouse or click it to change slides.

<demo src="./__demos__/CarouselHoverIndicators.en-US.tsx"></demo>

### Stop at the boundaries

The arrows are disabled at the first and last boundaries.

<demo src="./__demos__/CarouselBoundaries.en-US.tsx"></demo>

### Keyboard navigation

Focus the carousel and use the arrows in either reading direction. Home and End jump to the boundaries.

<demo src="./__demos__/CarouselKeyboard.en-US.tsx"></demo>

### Mousewheel navigation

Enable wheel navigation and scroll over the slides.

<demo src="./__demos__/CarouselMousewheel.en-US.tsx"></demo>

### Slide change events

Record previous and next slide numbers and the action source. Pass event: false for a silent jump.

<demo src="./__demos__/CarouselChangeEvents.en-US.tsx"></demo>

### Centered slides

Center the active slide while adjacent slides remain partially visible.

<demo src="./__demos__/CarouselCentered.en-US.tsx"></demo>

### Navigation arrows

Compare arrows shown always, on hover or focus, and never.

<demo src="./__demos__/CarouselArrowModes.en-US.tsx"></demo>

### Pause on hover

Toggle hover pausing during playback. Moving the pointer away starts a full interval.

<demo src="./__demos__/CarouselPauseOnHover.en-US.tsx"></demo>

### Autoplay

Start playback with a numeric interval. It stops at the final slide.

<demo src="./__demos__/CarouselAutoPlay.en-US.tsx"></demo>

### Custom indicators

Render chapter names and call to to navigate directly.

<demo src="./__demos__/CarouselChapterLinks.en-US.tsx"></demo>

### Multiple slides per view

Show two slides at a time and use a CSS expression for the gap.

<demo src="./__demos__/CarouselGalleryDemo.en-US.tsx"></demo>

### Controlled slide

Turn off acceptance to observe navigation requests while keeping the current slide.

<demo src="./__demos__/ControlledCarousel.en-US.tsx"></demo>

### Transition effects

Try slide, fade, and card effects with the same slides.

<demo src="./__demos__/CarouselEffects.en-US.tsx"></demo>

### Indicator style and position

Change indicator style and position independently.

<demo src="./__demos__/CarouselIndicatorModes.en-US.tsx"></demo>

### Auto-sized slides

Change card sizes and switch between horizontal and vertical layouts.

<demo src="./__demos__/AutoSizedCarousel.en-US.tsx"></demo>

### Interactive slide content

Edit the booking note, leave the slide, and return to see the retained value.

<demo src="./__demos__/CarouselInteractiveSlide.en-US.tsx"></demo>

### Scheduling and visibility

Hide or unmount during playback. Restoring the carousel starts a full interval.

<demo src="./__demos__/CarouselPlaybackLifecycle.en-US.tsx"></demo>
