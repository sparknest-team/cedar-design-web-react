import { useCallback, useState } from "react";
import type { CascaderOption, CascaderProps } from "@cedar-design/ui-react/cascader";

type Done = Parameters<NonNullable<CascaderProps["loadMore"]>>[1];
const roots = (): CascaderOption[] => [{ value: "root", label: "Remote group", isLeaf: false }];

export default function LoadMore() {
  const [options, setOptions] = useState(roots);
  const [pending, setPending] = useState<Done[]>([]);
  const [stale, setStale] = useState<Done[]>([]);
  const [status, setStatus] = useState("Expand Remote group, then settle below");
  const loadMore = useCallback<NonNullable<CascaderProps["loadMore"]>>((_, done) => {
    setPending(requests => [...requests, done]);
  }, []);
  function settle(success: boolean) {
    for (const done of pending) {
      done(success ? [{ value: "leaf", label: "Loaded child", isLeaf: true }] : undefined);
    }
    setPending([]);
    setStatus(success ? "Children received" : "Retry by expanding again");
  }
  function replace() {
    setStale(previous => [...previous, ...pending]);
    setPending([]);
    setOptions(roots());
    setStatus("Data replaced; old callbacks are invalid");
  }
  function finishOld() {
    for (const done of stale) done([{ value: "stale", label: "Stale child", isLeaf: true }]);
    setStale([]);
    setStatus("Old responses must not add Stale child");
  }
  return (
    <CSpace direction="column" size="lg">
      <CCascader editMode="direct" options={options} loadMore={loadMore} placeholder="Expand remote group" />
      <CCascaderPanel options={options} loadMore={loadMore} />
      <CSpace wrap>
        <CButton onClick={() => settle(true)} disabled={!pending.length}>Resolve</CButton>
        <CButton onClick={() => settle(false)} disabled={!pending.length}>Retry</CButton>
        <CButton onClick={replace}>Replace data</CButton>
        <CButton onClick={finishOld} disabled={!stale.length}>Resolve old</CButton>
      </CSpace>
      <p role="status">{status}</p>
      <p>loadMore uses a callback; its return value does not supply children.</p>
    </CSpace>
  );
}
