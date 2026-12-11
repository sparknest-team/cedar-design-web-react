import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState } from "react";
import { Button } from "../button";
import { Select } from "../select";
import type { SchedulerProps, SchedulerRequestResources } from "./props";
import type { SchedulerMessages } from "./locale";
import type { SchedulerResource } from "./core";

export interface RemoteResourceOptions {
  request: SchedulerRequestResources;
  resolveSelected: (ids: readonly string[]) => Promise<void>;
  remember: (items: readonly SchedulerResource[]) => void;
  onError?: SchedulerProps["onResourceError"];
  messages: SchedulerMessages;
}
interface ResourceSelectProps {
  remote?: RemoteResourceOptions;
  dimensionId?: string;
  excludeDimensions?: readonly string[];
  label: string;
  resources: readonly SchedulerResource[];
  value: readonly string[];
  disabled?: boolean;
  onChange(ids: string[]): void;
}

export function ResourceSelect(props: ResourceSelectProps) {
  if (props.remote) return <RemoteSelect {...props} remote={props.remote} />;
  const { label, resources, value, disabled, onChange } = props;
  const available = new Set(resources.map(resource => resource.id));
  return <label>{label}
    <select multiple value={value} disabled={disabled} onChange={event => {
      const selected = Array.from(event.target.selectedOptions, option => option.value);
      onChange([...value.filter(id => selected.includes(id)), ...selected.filter(id => !value.includes(id))]);
    }}>
      {resources.map(resource => <option key={resource.id} value={resource.id} disabled={resource.disabled}>{resource.label}</option>)}
      {value.filter(id => !available.has(id)).map(id => <option key={id} value={id}>{id}</option>)}
    </select>
  </label>;
}

function RemoteSelect({ remote, dimensionId, excludeDimensions, resources, label, value, disabled, onChange }: ResourceSelectProps & { remote: RemoteResourceOptions }) {
  const [items, setItems] = useState<SchedulerResource[]>([]);
  const [page, setPage] = useState<{ cursor?: string; failed?: boolean; loading?: boolean }>({});
  const controller = useRef<AbortController | null>(null);
  const query = useRef("");
  const open = useRef(false);
  const scope = JSON.stringify(excludeDimensions ?? []);
  const [identity, setIdentity] = useState({ request: remote.request, dimensionId, scope, disabled });
  if (identity.request !== remote.request || identity.dimensionId !== dimensionId || identity.scope !== scope || identity.disabled !== disabled) {
    setIdentity({ request: remote.request, dimensionId, scope, disabled });
    setItems([]);
    setPage({});
  }
  useLayoutEffect(() => () => { controller.current?.abort(); controller.current = null; }, [remote.request, dimensionId, scope, disabled]);
  async function load(text: string, cursor?: string) {
    if (disabled || !open.current) return;
    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    query.current = text;
    if (cursor === undefined) setItems([]);
    setPage({ cursor, loading: true });
    const params = { query: text, cursor, ...(dimensionId === undefined ? {} : { dimensionId }) };
    try {
      const result = await remote.request({ ...params, signal: current.signal });
      if (current.signal.aborted) return;
      remote.remember(result.items);
      setItems(previous => {
        const merged = new Map((cursor === undefined ? [] : previous).map(item => [item.id, item]));
        for (const item of result.items) merged.set(item.id, { ...item });
        return [...merged.values()];
      });
      setPage({ cursor: result.nextCursor !== cursor ? result.nextCursor : undefined });
    } catch (error) {
      if (current.signal.aborted) return;
      setPage({ failed: true, cursor });
      remote.onError?.(error, { type: "search", ...params });
    } finally {
      if (controller.current === current) controller.current = null;
    }
  }
  const options = new Map(items.filter(item => (dimensionId === undefined || item.dimensionId === dimensionId) &&
    !excludeDimensions?.includes(item.dimensionId ?? "")).map(item => [item.id, item]));
  const known = new Map(resources.map(item => [item.id, item]));
  for (const id of value) options.set(id, known.get(id) ?? options.get(id) ?? { id, label: id });
  function more() {
    if (!controller.current && (page.cursor || page.failed)) void load(query.current, page.cursor);
  }
  return <Select editMode="direct" multiple clearable filterable filterOption={false} searchDelay={0} disabled={disabled}
    aria-label={label} placeholder={label} value={[...value]} options={[...options.values()].map(item => ({
      value: item.id, label: known.get(item.id)?.label ?? item.label, disabled: known.get(item.id)?.disabled ?? item.disabled,
    }))} loading={!!page.loading && page.cursor === undefined} onValueChange={next => onChange(Array.isArray(next) ? next.map(String) : [])}
    onOpenChange={next => { open.current = next; if (next) { void remote.resolveSelected(value); void load(""); } else { controller.current?.abort(); setPage({}); } }}
    onSearch={text => { if (text !== query.current) void load(text); }} onDropdownReachBottom={() => { if (!page.failed) more(); }}
    showFooterOnEmpty footer={page.failed || page.cursor ? <Button variant="text" disabled={disabled || page.loading} onClick={event => { event.stopPropagation(); more(); }}>
      {page.failed ? remote.messages.retryResources : remote.messages.moreResources}</Button> : undefined} />;
}
