"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useEffect, useMemo, useSyncExternalStore } from "react";
import type { SchedulerEvent, SchedulerResource } from "./core";
import type { SchedulerResolveResources, SchedulerProps } from "./props";

function createDirectory(resolver?: SchedulerResolveResources) {
  const listeners = new Set<() => void>();
  const attempted = new Set<string>(), pending = new Set<string>();
  const requests = new Set<AbortController>();
  let snapshot = { items: new Map<string, SchedulerResource>(), failed: false };
  function publish(items: Map<string, SchedulerResource>, failed: boolean) {
    snapshot = { items, failed };
    for (const listener of listeners) listener();
  }
  function remember(items: readonly SchedulerResource[]) {
    if (!items.length) return;
    const next = new Map(snapshot.items);
    for (const item of items) next.set(item.id, { ...item });
    publish(next, snapshot.failed);
  }
  async function resolve(ids: readonly string[], locals: readonly SchedulerResource[], onError: SchedulerProps["onResourceError"], retry = false) {
    if (!resolver) return;
    const known = new Set(locals.map(item => item.id));
    const missing = [...new Set(ids)].filter(id => !known.has(id) && !snapshot.items.has(id) && !pending.has(id) && (retry || !attempted.has(id)));
    if (!missing.length) return;
    const controller = new AbortController();
    requests.add(controller);
    for (const id of missing) { attempted.add(id); pending.add(id); }
    if (snapshot.failed) publish(snapshot.items, false);
    try {
      const items = await resolver([...missing], { signal: controller.signal });
      if (!controller.signal.aborted) remember(items.filter(item => missing.includes(item.id)));
    } catch (error) {
      if (!controller.signal.aborted) {
        publish(snapshot.items, true);
        onError?.(error, { type: "resolve", ids: [...missing] });
      }
    } finally {
      requests.delete(controller);
      if (!controller.signal.aborted) for (const id of missing) pending.delete(id);
    }
  }
  return {
    resolve, remember, read: () => snapshot,
    subscribe(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; },
    cancel() {
      for (const controller of requests) controller.abort();
      requests.clear(); pending.clear(); attempted.clear();
    },
  };
}

export function useResourceDirectory(resources: readonly SchedulerResource[], events: readonly SchedulerEvent[],
  resolver: SchedulerResolveResources | undefined, onError: SchedulerProps["onResourceError"], filterIds: readonly string[]) {
  const store = useMemo(() => createDirectory(resolver), [resolver]);
  const snapshot = useSyncExternalStore(store.subscribe, store.read, store.read);
  const ids = useMemo(() => [...new Set([...events.flatMap(event => event.resourceIds ?? []), ...filterIds])], [events, filterIds]);
  useLayoutEffect(() => () => store.cancel(), [store]);
  useEffect(() => { if (resolver) store.remember(resources); }, [store, resources, resolver]);
  useEffect(() => { void store.resolve(ids, resources, onError); }, [store, ids, resources, onError]);
  const directory = useMemo(() => {
    if (!snapshot.items.size) return resources;
    const local = new Set(resources.map(item => item.id));
    return [...resources, ...[...snapshot.items.values()].filter(item => !local.has(item.id))];
  }, [snapshot.items, resources]);
  return { directory, failed: snapshot.failed, remember: store.remember, resolveSelected: (selected: readonly string[]) => store.resolve(selected, resources, onError, true), retry: () => store.resolve(ids, resources, onError, true) };
}
