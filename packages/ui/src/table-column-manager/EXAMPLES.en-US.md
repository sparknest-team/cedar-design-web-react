Dual-pane column management component: search and select available columns on the left, and drag to reorder, pin, or remove active columns on the right.

- Renders a built-in drawer container by default (controlled via `open` / `onOpenChange`) and returns assembled `columns` through `onConfirm`.
- Pass `inline` to render only the dual-pane content inside a custom dialog or container such as `CDialog`.
- Decoupled from `CTable`: `CTable` exposes extension points such as `columns`, `extraColumn`, `renderExtraHeader`, `renderActions`, and `onColumnResize`, while column management UI and persistence are composed externally.

## Basic examples

### Basic usage

Render `CTableColumnManager` directly as a drawer, or set `inline` to embed the panel inside `CDialog`.

<demo src="./__demos__/ColumnManagerBasic.en-US.tsx"></demo>

## Table integration and persistence

### With Table Ungrouped

Use flat `columnDefinitions` covering required columns, left/right pinning, column resizing, custom cell rendering, renaming, and header quick actions.

<demo src="./__demos__/ColumnManagerDemo.en-US.tsx"></demo>

### With Table Header Menu

Compose grouped columns and local storage persistence with `useTableColumnManager`:

- `extraColumn` + `renderExtraHeader`: trailing settings trigger in the table header
- `renderActions`: header cell menu powered by `manager.HeaderAction`
- `columns` + `onColumnResize`: synchronize column layout and resized widths

Use the final header’s settings button or a column header menu, then save and restore the layout.

<demo src="./__demos__/ColumnManagerGrouped.en-US.tsx"></demo>

### With Table

Switch between container modes externally: render `CTableColumnManager` directly for drawer mode, or pass `inline` inside `CDialog` for modal mode.

<demo src="./__demos__/ColumnManagerContainers.en-US.tsx"></demo>

## Async catalog and search

### Remote

Load the full column catalog asynchronously with `loadOptions` and filter candidates remotely with `remoteSearch`.

<demo src="./__demos__/ColumnManagerRemote.en-US.tsx"></demo>
