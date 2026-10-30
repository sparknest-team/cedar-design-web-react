# Initial component validation

Date: 2026-10-30 (Asia/Shanghai). Scope: Button / ButtonGroup alpha.

- `pnpm check:styles`: all 32 copied style assets match the recorded Vue working-tree hashes.
- `pnpm quality`: type checking, 18 behavior tests, ESM/CJS and declaration builds, production documentation build, and package consumption checks passed.
- Package checks create a real tgz with `pnpm pack`, extract it into a temporary consumer, resolve package exports, and verify that production CSS survives tree shaking.
- The built package renders with ReactDOMServer in a Node process without a DOM.
- Behavior tests cover native props/ref, keyboard submit, disabled/loading interception, anchor semantics, group inheritance and overrides, all five loading animations, StrictMode timer cleanup, and synchronous reentry.
- Browser checks covered click counts, group disabling and explicit overrides, outline appearance, dark theme, RTL, and the 32px default button height.

Remaining acceptance: React 18 compatibility matrix, Firefox/WebKit, native devices, Next.js integration, and exhaustive Vue/React visual parity. The package has not been published to npm; the documentation site has not been deployed.

## Input family validation

- Input, InputPassword, InputGroup and InputGroupLabel added in direct-edit mode.
- 24 Input behavior tests plus 18 existing Button tests pass (42 per library).
- Input tests include controlled rejection, accepted/rejected clear, empty-value factories, IME deduplication, external updates during composition, caret restoration, Unicode limits, trim commits, native form resets, inherited disabled/readonly state and password visibility.
- Browser checks verified controlled updates, clearing with retained focus, password visibility, Unicode truncation, group override behavior and default heights (Cedar 32px; Maple 48px). Maple at a phone viewport had no horizontal page overflow.
- Form context, async validation and popup editing remain outside this batch. React 18 and the full cross-browser/device matrix remain pending.
