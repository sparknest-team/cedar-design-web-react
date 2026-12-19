import { TableColumnHeaderAction, defaultHeaderActions, type HeaderActionKey, type TableColumnManagerHeaderActionBindings } from "./TableColumnHeaderAction";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useCallback, useMemo, useRef, useState, type SetStateAction } from "react";
import type { TableColumnData } from "../table/types";
import type { TableColumnManagerInstance, TableColumnManagerProps } from "./TableColumnManager";
import type { ColumnDefinition, ColumnDefinitionSource, ColumnDefinitions, ColumnManagerResult, ManagedTableColumn } from "./types";
import { applyColumnEdit, applyColumnFixed, getColumnEditInitialValues, type ColumnEditInput, buildColumnsResult, flattenCatalog, flattenTableColumns, mapLeafColumns, normalizeColumnManagerState, stateFromColumns } from "./utils";

export type EditColumnState = Required<ColumnEditInput>;
export interface InsertColumnContext {
  dataIndex: string;
  side: "left" | "right";
}
export type TableColumnManagerBindings = TableColumnManagerProps &
  Required<Pick<TableColumnManagerProps, "onChange" | "onOpenChange" | "onConfirm">>;

export interface UseTableColumnManagerOptions {
  defaultColumns: ManagedTableColumn[];
  headerActions?: readonly HeaderActionKey[];
  columnDefinitions?: ColumnDefinitions;
  columnSource?: ColumnDefinitionSource;
  columnDefaults?: Partial<TableColumnData>;
  createColumn?: (definition: ColumnDefinition) => TableColumnData;
}

function copyDefaults(input: ManagedTableColumn[]): TableColumnData[] {
  return input.map(({manager: _manager, children, ...column}) =>
    children?.length ? {...column, children:copyDefaults(children)} : column);
}

function mergeDefinitions(columns: ManagedTableColumn[], definitions: ColumnDefinitions = []): ColumnDefinitions {
  const leaves = flattenTableColumns(columns) as ManagedTableColumn[];
  const required = new Set(leaves.filter(column => column.manager?.required).map(column => column.dataIndex));
  const seen = new Set<string>();
  function include(item: ColumnDefinition) {
    seen.add(item.dataIndex);
    return required.has(item.dataIndex) ? {...item, required:true} : item;
  }
  const catalog = definitions.map(entry =>
    "children" in entry ? {...entry, children:entry.children.map(include)} : include(entry));
  for (const column of leaves) {
    const key = column.dataIndex!;
    if (!seen.has(key)) catalog.push(include({dataIndex:key, title:typeof column.title === "string" ? column.title : key}));
  }
  return catalog;
}

export function useTableColumnManager(options: UseTableColumnManagerOptions) {
  const {columnSource} = options;
  const [remote, setRemote] = useState<ColumnDefinitions>([]);
  const [resolved, setResolved] = useState<ColumnDefinition[]>([]);
  const [previousSource, setPreviousSource] = useState(columnSource);
  if (columnSource !== previousSource) {
    setPreviousSource(columnSource);
    setRemote([]);
    setResolved([]);
  }
  const definitions = options.columnDefinitions ?? remote;
  const catalogWith = useCallback((saved: ColumnDefinition[], candidates: ColumnDefinitions) => {
    const known = new Set(flattenCatalog(candidates).map(item => item.dataIndex));
    return mergeDefinitions(options.defaultColumns, [...candidates, ...saved.filter(item => !known.has(item.dataIndex))]);
  }, [options.defaultColumns]);
  const catalog = useMemo(() => catalogWith(resolved, definitions),
    [catalogWith, definitions, resolved]);
  const defaults = useMemo(() => copyDefaults(options.defaultColumns), [options.defaultColumns]);
  const [columns, updateColumns] = useState(() => copyDefaults(options.defaultColumns));
  const [resized, setResized] = useState(() => new Set<string>());
  const state = useMemo(() => stateFromColumns(columns, catalog, {widthKeys:resized}), [columns, catalog, resized]);
  const [draft, setDraft] = useState(state.items);
  const [managerVisible, setManagerVisible] = useState(false);
  const managerRef: { current: TableColumnManagerInstance | null } = useRef<TableColumnManagerInstance>(null);

  const requests = useRef({search:0, restore:0, active:false});
  const latest = useRef({options, resolved, definitions, defaults, catalog, catalogWith});
  useLayoutEffect(() => { latest.current = {options, resolved, definitions, defaults, catalog, catalogWith}; });
  useLayoutEffect(() => {
    const owner = requests.current;
    owner.active = true;
    return () => { owner.active = false; owner.search++; owner.restore++; };
  }, [columnSource]);

  const search = useCallback(async (keyword: string) => {
    const owner = requests.current;
    const source = latest.current.options.columnSource;
    if (!owner.active || !source) return [];
    const id = ++owner.search;
    const result = await source.search({keyword});
    const current = latest.current;
    if (id !== owner.search) return current.catalogWith(current.resolved, current.definitions);
    setRemote(result.items);
    return current.catalogWith(current.resolved, current.options.columnDefinitions ?? result.items);
  }, []);
  // A new source restarts the mounted editor's initial load; saved commands use the live source.
  const catalogCommands = useMemo(() => columnSource ? {
    loadOptions: () => search(""),
    async remoteSearch(keyword: string) { await search(keyword); },
  } : undefined, [columnSource, search]);

  function setColumns(next: SetStateAction<TableColumnData[]>) {
    requests.current.restore++;
    updateColumns(next);
  }
  const restore = useCallback(async (saved: unknown) => {
    const owner = requests.current;
    if (!owner.active) return;
    const id = ++owner.restore;
    const initial = latest.current;
    const source = initial.options.columnSource;
    let restored = initial.resolved;
    const savedItems = (saved as {items?: unknown} | null)?.items;
    if (source && Array.isArray(savedItems)) {
      const known = new Set(flattenCatalog(initial.catalog).map(item => item.dataIndex));
      const missing = new Set<string>();
      for (const item of savedItems) {
        if (typeof item?.dataIndex === "string" && item.dataIndex && !known.has(item.dataIndex)) missing.add(item.dataIndex);
      }
      if (missing.size) {
        const entries = await source.resolve([...missing]);
        if (id !== owner.restore) return;
        const replacements = new Set(entries.map(item => item.dataIndex));
        restored = [...latest.current.resolved.filter(item => !replacements.has(item.dataIndex)), ...entries];
        setResolved(restored);
      }
    }
    const current = latest.current;
    const available = current.catalogWith(restored, current.definitions);
    const normalized = normalizeColumnManagerState({state:saved, catalog:available,
      defaultState:stateFromColumns(current.defaults, available)});
    const result = buildColumnsResult({...normalized, columns:current.defaults, catalog:available,
      columnDefaults:current.options.columnDefaults, createColumn:current.options.createColumn});
    updateColumns(result.columns);
    setResized(new Set(normalized.items.filter(item => item.width != null).map(item => item.dataIndex)));
  }, []);
  function open() {
    setDraft(state.items.map(item => ({...item})));
    setManagerVisible(true);
  }
  function close() { setManagerVisible(false); }
  function confirm(result = managerRef.current?.getResult()) {
    if (result) {
      setColumns(result.columns);
      setResized(new Set(result.items.filter(item => item.width != null).map(item => item.dataIndex)));
    }
    close();
  }
  function handleColumnResize(dataIndex: string, width: number) {
    if (!dataIndex || !Number.isFinite(width) || width <= 0) return;
    setResized(previous => new Set(previous).add(dataIndex));
    setColumns(previous => mapLeafColumns(previous, col => col.dataIndex === dataIndex ? {...col, width} : col));
  }
  function getInsertableItems() {
    const visible = new Set(state.items.map(item => item.dataIndex));
    return flattenCatalog(catalog).filter(item => !visible.has(item.dataIndex));
  }
  function insertColumns({dataIndex, side, insertKeys}: InsertColumnContext & {insertKeys: string[]}) {
    if (!insertKeys.length) return;
    setColumns(previous => {
      const {items, layout} = stateFromColumns(previous, catalog, {widthKeys:resized});
      const keys = items.map(item => item.dataIndex);
      const anchor = items.find(item => item.dataIndex === dataIndex);
      if (!anchor) return previous;
      const known = new Set(keys);
      const added = [...new Set(insertKeys)].filter(key => !known.has(key))
        .map(key => ({dataIndex:key, fixed:anchor.fixed}));
      if (!added.length) return previous;
      return buildColumnsResult({items:[...items, ...added], prevKeys:keys, insertAt:{dataIndex, side},
        layout, columns:previous, registryColumns:defaults, catalog,
        columnDefaults:options.columnDefaults, createColumn:options.createColumn}).columns;
    });
  }
  function getEditInitialValues(dataIndex: string): EditColumnState {
    return {dataIndex, ...getColumnEditInitialValues({columns, catalog, dataIndex})};
  }
  function applyEdit(edit: ColumnEditInput) {
    setColumns(previous => applyColumnEdit({columns:previous, catalog, edit}).columns);
  }
  function freezeColumn(dataIndex: string, fixed?: "left" | "right") {
    setColumns(previous => {
      const {items, layout} = stateFromColumns(previous, catalog, {widthKeys:resized});
      return buildColumnsResult({items:applyColumnFixed({items, dataIndex, fixed}), layout, columns:previous, catalog}).columns;
    });
  }
  function removeColumn(dataIndex: string) {
    if (flattenCatalog(catalog).some(item => item.dataIndex === dataIndex && item.required)) return;
    setResized(previous => {
      const next = new Set(previous);
      next.delete(dataIndex);
      return next;
    });
    setColumns(previous => mapLeafColumns(previous, col => col.dataIndex === dataIndex ? null : col));
  }
  function resetToDefault() {
    setColumns(copyDefaults(options.defaultColumns));
    setResized(new Set());
  }
  const headerActions = options.headerActions ?? defaultHeaderActions;
  const [insert, setInsert] = useState<InsertColumnContext & {selected:string[]} | null>(null);
  const [edit, setEdit] = useState<ColumnEditInput | null>(null);
  function openInsert(dataIndex: string, side: "left" | "right") {
    setInsert({dataIndex, side, selected:[]});
  }
  function openEdit(dataIndex: string) {
    setEdit(getEditInitialValues(dataIndex));
  }
  function columnActions(dataIndex: string): TableColumnManagerHeaderActionBindings {
    return {actions:headerActions, onInsert:side => openInsert(dataIndex, side),
      onFreeze:side => freezeColumn(dataIndex, side), onUnfreeze:() => freezeColumn(dataIndex),
      onEdit:() => openEdit(dataIndex), onDelete:() => removeColumn(dataIndex)};
  }
  const leafColumns = useMemo(() => flattenTableColumns(columns).map(column => ({
    dataIndex:column.dataIndex!,
    title:typeof column.title === "string" ? column.title : column.dataIndex!,
    width:column.width,
    fixed:column.fixed,
  })), [columns]);
  const managerProps: TableColumnManagerBindings = {
    actionDialogs:insert || edit ? {
      insert, edit, candidates:insert ? getInsertableItems() : [],
      select:selected => setInsert(previous => previous && {...previous, selected}),
      changeEdit:setEdit, closeInsert:() => setInsert(null), closeEdit:() => setEdit(null),
      confirmInsert:() => {
        if (insert) insertColumns({...insert, insertKeys:insert.selected});
      },
      confirmEdit:() => { if (edit) applyEdit(edit); },
    } : undefined,
    value:draft, onChange:setDraft, columns, registryColumns:defaults,
    columnDefaults:options.columnDefaults, createColumn:options.createColumn, options:catalog,
    ...catalogCommands,
    open:managerVisible, onOpenChange:setManagerVisible, onConfirm:(result: ColumnManagerResult) => confirm(result),
  };
  return {columns, setColumns, managerVisible, managerRef, managerProps, state, leafColumns,
    open, close, confirm, restore, handleColumnResize, resetToDefault,
    getInsertableItems, insertColumns, getEditInitialValues, applyEdit, freezeColumn, removeColumn,
    headerActions, columnActions, HeaderAction:TableColumnHeaderAction, openInsert, openEdit, insert, setInsert, edit, setEdit};
}
