import { useMemo } from "react";
import Transfer, { type TransferItem, type TransferTargetItem } from "../transfer";
import type { ColumnCatalog, ColumnDefinition, ColumnManagerItem } from "./types";
import { isColumnCatalogGroup } from "./utils";

interface ColumnTransferProps {
  catalog: ColumnCatalog;
  items: ColumnManagerItem[];
  placeholder?: string;
  pending?: boolean;
  fallbackItem?: (key: string) => ColumnDefinition | undefined;
  onSearch?: (query: string) => void;
  onChange: (items: ColumnManagerItem[]) => void;
}

export function ColumnTransfer({catalog, items, pending, placeholder, fallbackItem, onSearch, onChange}: ColumnTransferProps) {
  const data = useMemo(() => {
    const choices: TransferItem[] = [];
    function add(definition: ColumnDefinition, group?: string) {
      const {dataIndex, title, required, disabled, tip} = definition;
      choices.push({value:dataIndex, label:title, group, required, disabled, tip});
    }
    for (const entry of catalog) {
      if (isColumnCatalogGroup(entry)) entry.children.forEach(child => add(child, entry.title));
      else add(entry);
    }
    const known = new Set(choices.map(choice => choice.value));
    for (const {dataIndex, title} of items) {
      if (known.has(dataIndex)) continue;
      const fallback = fallbackItem?.(dataIndex);
      add({...fallback, dataIndex, title:title ?? fallback?.title ?? dataIndex});
      known.add(dataIndex);
    }
    return choices;
  }, [catalog, items, fallbackItem]);

  const targets = useMemo(() => items.map(({dataIndex, title, fixed}) =>
    ({value:dataIndex, label:title, fixed})), [items]);

  function update(targets: TransferTargetItem[] | null) {
    const widths = new Map(items.map(item => [item.dataIndex, item.width]));
    onChange((targets ?? []).map(({value, label, fixed}) => {
      const dataIndex = String(value);
      const width = widths.get(dataIndex);
      return {dataIndex, ...(label && {title:label}), ...(fixed && {fixed}), ...(width != null && {width})};
    }));
  }

  return <Transfer className="c-table-column-manager" value={targets} data={data} disabled={pending}
    sourceFilterable sourceFilterPlaceholder={placeholder} targetDraggable targetOperation="menu"
    onChange={update} onSearch={(query, side) => { if (side === "source") onSearch?.(query); }}/>;
}
