## Core Principle: Three-Tier Spacing Ownership

Cedar (desktop) and Maple (mobile) share a unified container inset scale, three-tier spacing ownership model, and explicit `flush` container contract. Never stack horizontal padding across flow wrappers and surface containers at the same time:

| Tier | Representative Components | Default Horizontal Inset (`md`) | Responsibility |
| --- | --- | --- | --- |
| Surface Container | `Card`, `Section(outline / tonal)`, `List`, `Collapse`, Maple `Cell` | `16px` (`--c-sys-space-6`) | Owns background, border, or full-row hit targets across the five-step scale: `xs: 8px`, `sm: 12px`, `md: 16px`, `lg: 20px`, `xl: 24px` |
| Pure Flow Wrapper | `Form`, `Section(plain / heading-line)`, `PageHeader` | `0px` | Has no card border or fill; uses `padding-inline: 0` symmetrically so children align directly to the parent content box |
| Field Control | `readPretty`, `editMode="click / dblclick / popup"`, borderless inputs | `0px` text keyline | Read-only text and deferred-edit triggers start at `0px`; hover capsules expand outward internally |

## Scenario 1: Unified `16px` Keyline Across Standalone Containers

When `Card`, `Section(variant="outline" | "tonal")`, `List`, and `Collapse` stack vertically on a page, their default `md` headings, list item copy, and collapse header icons all align at `16px` (`--c-sys-space-6` / `--mp-sys-space-6`), eliminating the jagged edges previously caused by mixing `12px`, `13px`, `16px`, and `20px`.

## Scenario 2: Symmetric `0px` Edges on `Section(plain)`

`Section(variant="plain" | "heading-line")` is a pure flow grouping wrapper rather than a card surface. Both its header and body keep `0px` horizontal padding on both sides so trailing header actions (`extra`) align flush with form controls below.

## Scenario 3: In-Place Deferred Editing & Form Cell Mode Keylines

- **Desktop Cedar `editMode="click" | "dblclick"`**: `.c-field-presentation__reference` applies `margin-inline: -8px; padding: 0 8px` inside `.c-field-presentation__reference-group`, expanding the hover capsule outward while keeping the value text anchored at `0px` alongside `readPretty` rows and preserving overlay anchor coordinates.
- **Mobile Maple Form Cell Mode**: `Form` (`layout="horizontal"` + `itemDivider`) adds no outer inline padding of its own, sharing the `16px` keyline with `Cell` inside a `16px` page container or `Card`. Meanwhile, `editMode="popup"` sets `.mp-field-presentation__reference` horizontal padding to `0`, matching `Input(variant="standard")` and `readPretty`.

## Scenario 4: Explicit `flush` Containers for Borderless `List`

When a borderless `List(bordered={false})`, full-width `Table`, or mobile `Cell` sits inside a padded outer container, **setting `padding-inline: 0` on the child row is wrong** (it clips full-row hover backgrounds, dividers, and touch ripples inside the parent's `16px` padding), and **cross-component negative-margin CSS is avoided** so intermediate wrapper divs never break alignment or couple private DOM structures.

Every padded container exposes a unified **`flush`** prop that clears padding on the container body while preserving `16px` insets on headers and footers. Child `List` rows keep their native `16px` padding for edge-to-edge hover states, dividers, and a locked `16px` keyline:

| Container | `flush` Behavior & Per-Item Override |
| --- | --- |
| `Card` | Clears body padding and leading/trailing gaps when header/footer is absent; preserves header & footer insets |
| `Section` | Clears body padding while preserving header insets (`plain` / `heading-line` are already `0` and remain `0`) |
| `Collapse` / `Collapse.Item` | Clears expanded panel content padding; `Collapse.Item` inherits `Collapse` `flush` and accepts `flush={true \| false}` |
| `Tabs` / `TabPane` / `TabItem` | Clears default panel content padding; `TabPane` / `TabItem` inherits `Tabs` `flush` and accepts `flush={true \| false}` |
| `Drawer` | Clears drawer body padding while preserving header and footer `16px` insets (component & `Drawer.open({ flush: true })`) |
| `Dialog` | Clears body padding in standard (non-`simple`) mode while preserving header and footer insets |

```tsx
{/* 1. Card hosting a borderless List */}
<Card title="Node Inspection Checklist" topDivider flush>
  <List bordered={false} split>
    <List.Item>Core gateway node us-east-1</List.Item>
    <List.Item>Edge cache cluster ap-tokyo-2</List.Item>
  </List>
</Card>

{/* 2. Collapse with group-level flush and per-item flush={false} override */}
<Collapse defaultValue={["clusters", "policy"]} flush>
  <Collapse.Item name="clusters" title="Active Clusters (Full-Bleed List)">
    <List bordered={false} split>
      <List.Item>East production cluster prod-sh-01</List.Item>
      <List.Item>North DR cluster dr-bj-02</List.Item>
    </List>
  </Collapse.Item>
  <Collapse.Item name="policy" title="Maintenance Window (Padded Copy)" flush={false}>
    Rolling kernel patch upgrades run every Thursday between 02:00 and 04:00.
  </Collapse.Item>
</Collapse>

{/* 3. Drawer + Tabs composition */}
<Drawer open={open} onOpenChange={setOpen} title="Instance Details" topDivider flush>
  <Tabs defaultValue="events">
    <Tabs.TabPane name="events" title="Event Stream" flush>
      <List bordered={false} split>
        <List.Item>00:12 Auto-scaling completed</List.Item>
        <List.Item>00:08 Health check passed</List.Item>
      </List>
    </Tabs.TabPane>
    <Tabs.TabPane name="notes" title="Notes">
      <div style={{ padding: "0 16px" }}>Padded tabs keep their default vertical rhythm.</div>
    </Tabs.TabPane>
  </Tabs>
</Drawer>
```

## Mandatory Checklist for Future Component Changes

1. Bordered or filled surface containers must follow `xs(8px) / sm(12px) / md(16px) / lg(20px) / xl(24px)` horizontal insets.
2. Containers with default body padding must expose `flush?: boolean` to zero out body padding (compound containers such as `Collapse` and `Tabs` must support group inheritance plus per-item boolean overrides); never write cross-component negative-margin selectors to cancel parent padding.
3. Unbordered flow wrappers must never add asymmetric or implicit inline padding.
4. Deferred-edit hover capsules must expand outward inside the anchor wrapper with negative `margin-inline` + equal `padding-inline` so the `0px` text keyline and popup coordinates never shift.
