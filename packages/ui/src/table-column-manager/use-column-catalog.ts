import { useLayoutEffect } from "../_utils/use-layout-effect";
import { notifyService } from "../_utils/notify-service";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ColumnCatalog } from "./types";

export interface CatalogOptions {
  options?: ColumnCatalog;
  loadOptions?: () => Promise<ColumnCatalog>;
  remoteSearch?: (query: string) => Promise<void>;
  onLoadError?: (cause: unknown, source: "catalog" | "search") => void;
}
const empty: ColumnCatalog = [];

export function useColumnCatalog({options = empty, loadOptions, remoteSearch, onLoadError}: CatalogOptions) {
  const [catalog, setCatalog] = useState(options);
  const [catalogPending, setCatalogPending] = useState(false);
  const [searchPending, setSearchPending] = useState(false);
  const generations = useRef({catalog:0, search:0});
  const [previousOptions, setPreviousOptions] = useState(options);
  if (options !== previousOptions) {
    setPreviousOptions(options);
    setCatalog(options);
    setCatalogPending(false);
  }
  const [previousSearch, setPreviousSearch] = useState(() => remoteSearch);
  if (remoteSearch !== previousSearch) {
    setPreviousSearch(() => remoteSearch);
    setSearchPending(false);
  }
  const mounted = useRef(false);
  const committed = useRef({loadOptions, onLoadError});
  useLayoutEffect(() => { committed.current = {loadOptions, onLoadError}; }, [loadOptions, onLoadError]);
  useLayoutEffect(() => {
    const active = generations.current;
    mounted.current = true;
    return () => {
      mounted.current = false;
      active.catalog++;
      active.search++;
    };
  }, []);

  const loadCatalog = useCallback(async () => {
    if (!mounted.current) return;
    const loadOptions = committed.current.loadOptions;
    const id = ++generations.current.catalog;
    setCatalogPending(!!loadOptions);
    if (!loadOptions) return;
    try {
      const next = await loadOptions();
      if (id === generations.current.catalog) setCatalog(next);
    } catch (cause) {
      if (id === generations.current.catalog) notifyService(globalThis.document, committed.current.onLoadError, cause, "catalog");
      throw cause;
    } finally {
      if (id === generations.current.catalog) setCatalogPending(false);
    }
  }, []);

  // Local options supersede the pending result; a new loader also starts a fresh request.
  useLayoutEffect(() => {
    generations.current.catalog++;
  }, [options, loadOptions]);
  useEffect(() => { void loadCatalog().catch(() => {}); }, [loadCatalog, loadOptions]);
  useLayoutEffect(() => {
    generations.current.search++;
  }, [remoteSearch]);
  async function search(query: string) {
    if (!mounted.current || !remoteSearch) return;
    const id = ++generations.current.search;
    setSearchPending(true);
    try {
      await remoteSearch(query);
    } catch (cause) {
      if (id === generations.current.search) notifyService(globalThis.document, committed.current.onLoadError, cause, "search");
    } finally {
      if (id === generations.current.search) setSearchPending(false);
    }
  }
  return {catalog, pending: catalogPending || searchPending, loadCatalog, search};
}
