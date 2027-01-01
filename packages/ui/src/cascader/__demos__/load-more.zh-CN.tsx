import { useCallback, useState } from "react";
import type { CascaderOption, CascaderProps } from "@cedar-design/ui-react/cascader";

type Done = Parameters<NonNullable<CascaderProps["loadMore"]>>[1];
const roots = (): CascaderOption[] => [{ value: "root", label: "Remote group", isLeaf: false }];

export default function LoadMore() {
  const [options, setOptions] = useState(roots);
  const [pending, setPending] = useState<Done[]>([]);
  const [stale, setStale] = useState<Done[]>([]);
  const [status, setStatus] = useState("展开 Remote group 后选择返回结果");
  const loadMore = useCallback<NonNullable<CascaderProps["loadMore"]>>((_, done) => {
    setPending(requests => [...requests, done]);
  }, []);
  function settle(success: boolean) {
    for (const done of pending) {
      done(success ? [{ value: "leaf", label: "Loaded child", isLeaf: true }] : undefined);
    }
    setPending([]);
    setStatus(success ? "子项已返回" : "done() 结束等待，可重新展开重试");
  }
  function replace() {
    setStale(previous => [...previous, ...pending]);
    setPending([]);
    setOptions(roots());
    setStatus("已替换数据，旧回调失效");
  }
  function finishOld() {
    for (const done of stale) done([{ value: "stale", label: "Stale child", isLeaf: true }]);
    setStale([]);
    setStatus("旧请求已返回，不应出现 Stale child");
  }
  return (
    <CSpace direction="column" size="lg">
      <CCascader editMode="direct" options={options} loadMore={loadMore} placeholder="展开远程分组" />
      <CCascaderPanel options={options} loadMore={loadMore} />
      <CSpace wrap>
        <CButton onClick={() => settle(true)} disabled={!pending.length}>返回子项</CButton>
        <CButton onClick={() => settle(false)} disabled={!pending.length}>结束并重试</CButton>
        <CButton onClick={replace}>替换数据</CButton>
        <CButton onClick={finishOld} disabled={!stale.length}>返回旧请求</CButton>
      </CSpace>
      <p role="status">{status}</p>
      <p>load-more 使用 done(children) 成功、done() 结束等待；返回值不作为子项。</p>
    </CSpace>
  );
}
