# @cedar-design/resolver-react

## 1.0.0

### Patch Changes

- Updated dependencies [[`46709a4`](https://github.com/sparknest-team/cedar-design-web-react/commit/46709a47bb2e4b162fc885577b58f485bd75a961)]:
  - @cedar-design/ui-react@1.0.0
  - @cedar-design/icons-react@1.0.0

## 0.5.1

### Patch Changes

- Updated dependencies [[`f8a8206`](https://github.com/sparknest-team/cedar-design-web-react/commit/f8a82066b3dcb79f189a0ced6fa5bec9d65d06e0)]:
  - @cedar-design/ui-react@0.5.1
  - @cedar-design/icons-react@0.5.1

## 0.5.0

### Patch Changes

- Updated dependencies [[`0994aca`](https://github.com/sparknest-team/cedar-design-web-react/commit/0994aca2aed3b4be5fa51ec76beeeceae919e73f)]:
  - @cedar-design/ui-react@0.5.0
  - @cedar-design/icons-react@0.5.0

## 0.4.2

### Patch Changes

- Updated dependencies [[`defa2ba`](https://github.com/sparknest-team/cedar-design-web-react/commit/defa2bae32af4fb6d3340fe5714113b4e0b3a5c8), [`d904c0a`](https://github.com/sparknest-team/cedar-design-web-react/commit/d904c0a2c3b8bd4a0c9837f9b2fe8e72394f6357)]:
  - @cedar-design/ui-react@0.4.2
  - @cedar-design/icons-react@0.4.2

## 0.4.1

### Patch Changes

- Updated dependencies [[`b1b14de`](https://github.com/sparknest-team/cedar-design-web-react/commit/b1b14de111b7283adc7be699c7f14d25a5acbb7f)]:
  - @cedar-design/ui-react@0.4.1
  - @cedar-design/icons-react@0.4.1

## 0.4.0

### Patch Changes

- Updated dependencies [[`544a851`](https://github.com/sparknest-team/cedar-design-web-react/commit/544a851b748671e514df0333539d8928b44b6794), [`8469e2f`](https://github.com/sparknest-team/cedar-design-web-react/commit/8469e2f98b775ee5b1c2108e67dc3d17c8f5d7f7)]:
  - @cedar-design/ui-react@0.4.0
  - @cedar-design/icons-react@0.4.0

## 0.3.1

### Patch Changes

- Updated dependencies [[`1f4046b`](https://github.com/sparknest-team/cedar-design-web-react/commit/1f4046b910d24c9f6c87e032bc9a8c1f1ae16dd3)]:
  - @cedar-design/ui-react@0.3.1
  - @cedar-design/icons-react@0.3.1

## 0.3.0

### Patch Changes

- Updated dependencies [[`54baf1a`](https://github.com/sparknest-team/cedar-design-web-react/commit/54baf1a7a939b623bcb45ca2b090e91762090de8), [`dffc17d`](https://github.com/sparknest-team/cedar-design-web-react/commit/dffc17d746f73951d58d79747bc7ead6dca12eb0)]:
  - @cedar-design/ui-react@0.3.0
  - @cedar-design/icons-react@0.3.0

## 0.2.0

### Minor Changes

- [#3](https://github.com/sparknest-team/cedar-design-web-react/pull/3) [`9268cdc`](https://github.com/sparknest-team/cedar-design-web-react/commit/9268cdc30e2280388b2d3b71041185f091c9c39b) Thanks [@sparknest-team](https://github.com/sparknest-team)! - **Breaking Change:** Remove the `Segmented` (`CSegmented`) component, its subpath exports (`@cedar-design/ui-react/segmented`, `@cedar-design/ui-react/segmented/style`), styles, and auto-import resolver entries.
  
  Single-choice segmented controls are now unified under `RadioGroup` (`variant="enclosed"` / `variant="capsule"`), and both `RadioGroup` and `CheckboxGroup` now support the `block` prop to stretch to full parent width with equal-width items in horizontal segmented layouts.
  
  ### Migration Guide
  
  - Replace `<Segmented value={val} options={options} onChange={onChange} />` with `<RadioGroup variant="enclosed" value={val} options={options} onChange={onChange} />` (or `variant="capsule"` for pill-shaped segments).
  - Keep `block` directly on `<RadioGroup variant="enclosed" block ... />` (also supported on `CheckboxGroup`).
  - Replace `renderLabel={({ data }) => ...}` directly with `RadioGroup`'s `renderLabel={({ data, checked }) => ...}`.
  - Replace subpath imports `@cedar-design/ui-react/segmented` and `@cedar-design/ui-react/segmented/style` with `@cedar-design/ui-react/radio` and `@cedar-design/ui-react/radio/style`.

### Patch Changes

- Updated dependencies [[`9268cdc`](https://github.com/sparknest-team/cedar-design-web-react/commit/9268cdc30e2280388b2d3b71041185f091c9c39b), [`695a4cf`](https://github.com/sparknest-team/cedar-design-web-react/commit/695a4cf513122d57b00a22b4e2a7bc40168007fb), [`9268cdc`](https://github.com/sparknest-team/cedar-design-web-react/commit/9268cdc30e2280388b2d3b71041185f091c9c39b)]:
  - @cedar-design/ui-react@0.2.0
  - @cedar-design/icons-react@0.2.0
