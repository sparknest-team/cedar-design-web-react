import { useCallback, useEffect, useRef, useState } from "react";

const candidates = ["Alice", "Bob"];

export default function MentionManualLoading() {
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(0);
  const [status, setStatus] = useState("等待数据");
  const requestsRef = useRef(new Set<(failed?: boolean) => void>());

  const settle = useCallback((failed = false, updateStatus = true) => {
    if (updateStatus) {
      setStatus(failed ? "请求失败，可继续输入重试" : "数据已返回");
    }
    for (const finish of [...requestsRef.current]) {
      finish(failed);
    }
  }, []);

  useEffect(() => () => settle(false, false), [settle]);

  const load = useCallback((query: string, { signal }: { signal: AbortSignal }) => {
    return new Promise<string[]>((resolve, reject) => {
      const finish = (failed = false) => {
        requestsRef.current.delete(finish);
        setPending(requestsRef.current.size);
        signal.removeEventListener("abort", cancel);
        if (failed) reject(new Error("Candidate request failed"));
        else {
          resolve(
            candidates.filter((name) =>
              name.toLowerCase().includes(query.toLowerCase()),
            ),
          );
        }
      };
      const cancel = () => finish();
      requestsRef.current.add(finish);
      setPending(requestsRef.current.size);
      signal.addEventListener("abort", cancel, { once: true });
    });
  }, []);

  return (
    <CSpace direction="column" style={{ width: "100%" }} size={16}>
      <h4>业务控制</h4>
      <div>
        <CSwitch
          value={loading}
          onValueChange={(next) => setLoading(Boolean(next))}
          aria-label="业务加载状态"
        />
      </div>
      <CMention
        editMode="direct"
        loading={loading}
        options={candidates}
        placeholder="单行输入 @"
        aria-label="单行输入 @"
      />
      <CMention
        editMode="direct"
        type="textarea"
        loading={loading}
        options={candidates}
        placeholder="多行输入 @"
        aria-label="多行输入 @"
      />
      <p>loading 只控制显示，两种输入框均可继续编辑。普通事件返回 Promise 不会触发等待。</p>
      <h4>数据源等待</h4>
      <CMention
        editMode="direct"
        options={load}
        placeholder="输入 @a，手动返回候选数据"
        aria-label="输入 @a，手动返回候选数据"
        onLoadError={() => {}}
      />
      <CSpace>
        <CButton disabled={!pending} onClick={() => settle(false)}>
          返回数据
        </CButton>
        <CButton disabled={!pending} onClick={() => settle(true)}>
          模拟失败
        </CButton>
      </CSpace>
      <p role="status">{pending ? "请求中，仍可输入" : status}</p>
    </CSpace>
  );
}
