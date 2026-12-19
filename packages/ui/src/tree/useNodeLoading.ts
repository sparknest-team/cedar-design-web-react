import { useLayoutEffect } from "../_utils/use-layout-effect";
import { notifyService } from "../_utils/notify-service";
import { useReducer, useRef, type RefObject } from "react";
import type { TreeLoadMore, Row, TreeNodeData, TreeNodeValue } from "./model";

interface Request {
  node: TreeNodeData;
  loader: TreeLoadMore;
  result?: { ok: true } | { ok: false; error: unknown };
}

export function useNodeLoading(root: RefObject<HTMLDivElement | null>, rows: Map<TreeNodeValue, Row>, loader: TreeLoadMore | undefined,
  onLoaded: (key: TreeNodeValue) => void, onError?: (error: unknown, node: TreeNodeData) => void) {
  const requests = useRef(new Map<TreeNodeValue, Request>());
  const mounted = useRef(false);
  const [, redraw] = useReducer((revision: number) => revision + 1, 0);
  useLayoutEffect(() => {
    mounted.current = true;
    const active = requests.current;
    return () => {
      mounted.current = false;
      active.clear();
    };
  }, []);
  useLayoutEffect(() => {
    for (const [key, request] of requests.current) {
      if (request.loader !== loader || rows.get(key)?.data !== request.node) {
        requests.current.delete(key);
        continue;
      }
      if (!request.result) continue;
      requests.current.delete(key);
      if (request.result.ok) onLoaded(key);
      else notifyService(root.current?.ownerDocument,onError,request.result.error,request.node);
      // Apply each completion to the latest expanded and checked values.
      redraw();
      break;
    }
  });
  function busy(row: Row) {
    const request = requests.current.get(row.key);
    return !!request && request.node === row.data && request.loader === loader;
  }
  async function load(row: Row) {
    if (!mounted.current || !loader || busy(row)) return;
    const request: Request = { node: row.data, loader };
    requests.current.set(row.key, request);
    redraw();
    try {
      await loader(row.data);
      request.result = { ok: true };
    } catch (error) {
      request.result = { ok: false, error };
    }
    if (requests.current.get(row.key) === request) redraw();
  }
  return { busy, load };
}
