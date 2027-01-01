# @cedar-design/ui-react

## 1.0.0

### Major Changes

- [#28](https://github.com/sparknest-team/cedar-design-web-react/pull/28) [`46709a4`](https://github.com/sparknest-team/cedar-design-web-react/commit/46709a47bb2e4b162fc885577b58f485bd75a961) Thanks [@sparknest-team](https://github.com/sparknest-team)! - feat(ui): release Cedar Design Web React 1.0.0 with unified `@sparknest/map-core` Map engine, 6 built-in locales, `Themes.firefly` & 16-option `Themes.fromSeed`, and full 4-library isomorphic API contracts (`0`-based `index`, `before*` async guards, `resolveUrl`, `Upload` `request`)

## 0.5.1

### Patch Changes

- [#26](https://github.com/sparknest-team/cedar-design-web-react/pull/26) [`f8a8206`](https://github.com/sparknest-team/cedar-design-web-react/commit/f8a82066b3dcb79f189a0ced6fa5bec9d65d06e0) Thanks [@sparknest-team](https://github.com/sparknest-team)! - docs(ui): add mainstream bundler on-demand configuration (Vite, Rsbuild, Rspack, Webpack 5, Rollup, Next.js) and platform compatibility / Webpack 4 integration guide

## 0.5.0

### Minor Changes

- [#24](https://github.com/sparknest-team/cedar-design-web-react/pull/24) [`0994aca`](https://github.com/sparknest-team/cedar-design-web-react/commit/0994aca2aed3b4be5fa51ec76beeeceae919e73f) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Upgrade `@sparknest/*-react` to `^1.2.0`, remove legacy `--c-color-*` pseudo-semantic CSS variable aliases in favor of canonical `--c-sys-color-*` tokens, standardize component & internal CSS variables to zero-abbreviation and property-before-state suffix ordering, emit W3C DTCG `$description` comments in `system.less`, and reorganize documentation sidebar navigation into "Themes and Foundations" and "Utilities and Atomic CSS".

## 0.4.2

### Patch Changes

- [#21](https://github.com/sparknest-team/cedar-design-web-react/pull/21) [`defa2ba`](https://github.com/sparknest-team/cedar-design-web-react/commit/defa2bae32af4fb6d3340fe5714113b4e0b3a5c8) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Align Steps vertical layout, icon packaging script, synced upstream styles, and 11-scenario practice demos with `@sparknest/*-react` 1.1.2.

- [#23](https://github.com/sparknest-team/cedar-design-web-react/pull/23) [`d904c0a`](https://github.com/sparknest-team/cedar-design-web-react/commit/d904c0a2c3b8bd4a0c9837f9b2fe8e72394f6357) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Align temporal picker presentations, synced upstream component styles, alignment & AI tooling documentation, MCP server & snapshot tooling, and upgrade `@sparknest/*-react` to `^1.1.4`.

## 0.4.1

### Patch Changes

- [#19](https://github.com/sparknest-team/cedar-design-web-react/pull/19) [`b1b14de`](https://github.com/sparknest-team/cedar-design-web-react/commit/b1b14de111b7283adc7be699c7f14d25a5acbb7f) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Pre-reserve root scrollbar padding before applying overflow hidden to prevent scroll position jumps.

## 0.4.0

### Minor Changes

- [#12](https://github.com/sparknest-team/cedar-design-web-react/pull/12) [`544a851`](https://github.com/sparknest-team/cedar-design-web-react/commit/544a851b748671e514df0333539d8928b44b6794) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Upgrade CSS tokens to W3C DTCG 2025.10 with OKLCH `Themes.fromSeed()`, retire bare RGB channel tokens, and refactor multi-axis components to explicit prefixed BEM modifiers and orthogonal internal custom property registers.

- [#14](https://github.com/sparknest-team/cedar-design-web-react/pull/14) [`8469e2f`](https://github.com/sparknest-team/cedar-design-web-react/commit/8469e2f98b775ee5b1c2108e67dc3d17c8f5d7f7) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Enforce strict zero-abbreviation CSS variable naming across all component tokens and internal registers (`-background-color`, `-border-radius`, `-padding-horizontal`/`-padding-vertical`, property-suffix ordering, full-word internal registers) and bump `@sparknest/*` tooling dependencies to `^1.1.0`.

## 0.3.1

### Patch Changes

- [#9](https://github.com/sparknest-team/cedar-design-web-react/pull/9) [`1f4046b`](https://github.com/sparknest-team/cedar-design-web-react/commit/1f4046b910d24c9f6c87e032bc9a8c1f1ae16dd3) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Document npm installation in README and verify automated OIDC trusted publishing.

## 0.3.0

### Minor Changes

- [#6](https://github.com/sparknest-team/cedar-design-web-react/pull/6) [`dffc17d`](https://github.com/sparknest-team/cedar-design-web-react/commit/dffc17d746f73951d58d79747bc7ead6dca12eb0) Thanks [@sparknest-team](https://github.com/sparknest-team)! - **Breaking Change:** Remove legacy boolean `error` prop and `'error'` validation status across form and field components in favor of semantic `status="danger"`, establish 1:1 style syncing from `cedar-design-web` via `pnpm sync:styles`, and refactor overlay layer hook and component styles.

### Patch Changes

- [#7](https://github.com/sparknest-team/cedar-design-web-react/pull/7) [`54baf1a`](https://github.com/sparknest-team/cedar-design-web-react/commit/54baf1a7a939b623bcb45ca2b090e91762090de8) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Fix docs navigation drawer, search index items, and exclude unpublished supplemental links.

## 0.2.0

### Minor Changes

- [#3](https://github.com/sparknest-team/cedar-design-web-react/pull/3) [`9268cdc`](https://github.com/sparknest-team/cedar-design-web-react/commit/9268cdc30e2280388b2d3b71041185f091c9c39b) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Unify `shape` geometry props, Naive UI-style dual-border-overlay collapsing across `Button` / `ButtonGroup` / `SplitButton` / `InputGroup` / `FieldDecorator` / `VerificationCode` / `Tabs` / `Collapse` / `Transfer` / `Table`, add `variant="outline"` to `Radio` and `Checkbox`, retire legacy brand skin presets, and isolate popup draft form status.

- [#3](https://github.com/sparknest-team/cedar-design-web-react/pull/3) [`9268cdc`](https://github.com/sparknest-team/cedar-design-web-react/commit/9268cdc30e2280388b2d3b71041185f091c9c39b) Thanks [@sparknest-team](https://github.com/sparknest-team)! - **Breaking Change:** Remove the `Segmented` (`CSegmented`) component, its subpath exports (`@cedar-design/ui-react/segmented`, `@cedar-design/ui-react/segmented/style`), styles, and auto-import resolver entries.
  
  Single-choice segmented controls are now unified under `RadioGroup` (`variant="enclosed"` / `variant="capsule"`), and both `RadioGroup` and `CheckboxGroup` now support the `block` prop to stretch to full parent width with equal-width items in horizontal segmented layouts.
  
  ### Migration Guide
  
  - Replace `<Segmented value={val} options={options} onChange={onChange} />` with `<RadioGroup variant="enclosed" value={val} options={options} onChange={onChange} />` (or `variant="capsule"` for pill-shaped segments).
  - Keep `block` directly on `<RadioGroup variant="enclosed" block ... />` (also supported on `CheckboxGroup`).
  - Replace `renderLabel={({ data }) => ...}` directly with `RadioGroup`'s `renderLabel={({ data, checked }) => ...}`.
  - Replace subpath imports `@cedar-design/ui-react/segmented` and `@cedar-design/ui-react/segmented/style` with `@cedar-design/ui-react/radio` and `@cedar-design/ui-react/radio/style`.

### Patch Changes

- [#1](https://github.com/sparknest-team/cedar-design-web-react/pull/1) [`695a4cf`](https://github.com/sparknest-team/cedar-design-web-react/commit/695a4cf513122d57b00a22b4e2a7bc40168007fb) Thanks [@sparknest-team](https://github.com/sparknest-team)! - DateRangePicker defaults to paired calendars. Its footer switches to time columns with overlay scrollbars. The start and end headings display the formatted draft times. Selecting a heading or a time option activates that endpoint. In the paired calendar, Now orders an editable reversed range before confirmation using the configured exchangeTime policy.
  
  DateRange and TimeRange use a two-line endpoint switch in endpoint mode. Their standalone picker examples are available from the field documentation pages.
