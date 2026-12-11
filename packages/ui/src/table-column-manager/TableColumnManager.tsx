"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useCallback, useImperativeHandle, useRef, useState } from "react";
import Drawer from "../drawer";
import { useI18n } from "../locale";
import type { TableColumnData } from "../table/types";
import { ColumnActionDialogs, type ColumnActionDialogsProps } from "./ColumnActionDialogs";
import { ColumnTransfer } from "./ColumnTransfer";
import { useColumnCatalog, type CatalogOptions } from "./use-column-catalog";
import type { ColumnDefinition, ColumnManagerInsertAt, ColumnManagerItem, ColumnManagerResult } from "./types";
import { buildColumnsResult } from "./utils";

export interface TableColumnManagerProps extends CatalogOptions {
  value?: ColumnManagerItem[];
  defaultValue?: ColumnManagerItem[];
  columns?: TableColumnData[];
  registryColumns?: TableColumnData[];
  columnDefaults?: Partial<TableColumnData>;
  createColumn?: (definition: ColumnDefinition) => TableColumnData;
  fallbackItem?: (key: string) => ColumnDefinition | undefined;
  insertAt?: ColumnManagerInsertAt;
  placeholder?: string;
  inline?: boolean;
  open?: boolean;
  actionDialogs?: ColumnActionDialogsProps;
  drawerTitle?: string;
  drawerWidth?: string | number;
  onValueChange?: (items: ColumnManagerItem[]) => void;
  onChange?: (items: ColumnManagerItem[]) => void;
  onOpenChange?: (open: boolean) => void;
  onConfirm?: (result: ColumnManagerResult) => void;
}
export interface TableColumnManagerInstance {
  getResult(): ColumnManagerResult;
  resetInitialKeys(): void;
  loadCatalog(): Promise<void>;
}

const ColumnManagerControl = forwardRef<TableColumnManagerInstance, TableColumnManagerProps>(
  function TableColumnManager(props, ref) {
    const {locale} = useI18n();
    const [local, setLocal] = useState<ColumnManagerItem[]>(() => props.defaultValue ?? props.value ?? []);
    const latestLocal = useRef(local);
    const [previousValue, setPreviousValue] = useState(props.value);
    if (props.value !== previousValue) {
      setPreviousValue(props.value);
      if (props.value !== undefined) setLocal(props.value);
    }
    useLayoutEffect(() => { latestLocal.current = local; }, [local]);
    const items = props.value ?? local;
    const initialKeys = useRef(items.map(item => item.dataIndex));
    const {catalog, pending, search, loadCatalog} = useColumnCatalog(props);
    const resultInputs = useRef({props, catalog});
    useLayoutEffect(() => { resultInputs.current = {props, catalog}; }, [props, catalog]);
    const readItems = useCallback(() => resultInputs.current.props.value ?? latestLocal.current, []);
    const getResult = useCallback(() => {
      const {props, catalog} = resultInputs.current;
      return buildColumnsResult({
        catalog, items:readItems(), columns:props.columns ?? [], registryColumns:props.registryColumns,
        insertAt:props.insertAt, prevKeys:initialKeys.current,
        columnDefaults:props.columnDefaults, createColumn:props.createColumn,
      });
    }, [readItems]);
    useImperativeHandle(ref, () => ({
      getResult, loadCatalog, resetInitialKeys() { initialKeys.current = readItems().map(item => item.dataIndex); },
    }), [getResult, loadCatalog, readItems]);
    const editor = <ColumnTransfer {...{catalog, items, pending}} onSearch={search}
      placeholder={props.placeholder} fallbackItem={props.fallbackItem} onChange={next => {
        latestLocal.current = next;
        setLocal(next);
        props.onValueChange?.(next);
        props.onChange?.(next);
      }}/>;
    return <>{props.inline ? <div>{editor}</div> : <Drawer open={props.open ?? false} title={props.drawerTitle ?? (locale.startsWith("zh") ? "自定义列" : "Customize columns")}
      width={props.drawerWidth ?? 720} onOpenChange={props.onOpenChange}
      onConfirm={() => props.onConfirm?.(getResult())}>{editor}</Drawer>}
      {props.actionDialogs && <ColumnActionDialogs {...props.actionDialogs}/>}
    </>;
  }
);

const columnManagerProps = {
  value: Array, defaultValue: Array, columns: Array, registryColumns: Array,
  columnDefaults: Object, createColumn: Function, fallbackItem: Function,
  options: Array, loadOptions: Function, remoteSearch: Function, insertAt: Object,
  placeholder: String, inline: Boolean, open: Boolean, actionDialogs: Object,
  drawerTitle: String, drawerWidth: [String, Number],
};
export const TableColumnManager = withPropsDefaults<TableColumnManagerProps, TableColumnManagerInstance>(
  ColumnManagerControl, columnManagerProps,
);
