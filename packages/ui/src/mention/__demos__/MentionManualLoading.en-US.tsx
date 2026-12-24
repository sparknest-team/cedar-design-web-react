import { useCallback, useEffect, useRef, useState } from "react";

const candidates = ["Alice", "Bob"];

export default function MentionManualLoading() {
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(0);
  const [status, setStatus] = useState("Waiting for data");
  const requestsRef = useRef(new Set<(failed?: boolean) => void>());

  const settle = useCallback((failed = false, updateStatus = true) => {
    if (updateStatus) {
      setStatus(failed ? "Failed; type to retry" : "Data received");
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
      <h4>Manual loading</h4>
      <div>
        <CSwitch
          value={loading}
          onValueChange={(next) => setLoading(Boolean(next))}
          aria-label="Manual loading"
        />
      </div>
      <CMention
        editMode="direct"
        loading={loading}
        options={candidates}
        placeholder="Single line"
        aria-label="Single line"
      />
      <CMention
        editMode="direct"
        type="textarea"
        loading={loading}
        options={candidates}
        placeholder="Multiple lines"
        aria-label="Multiple lines"
      />
      <p>Loading does not disable editing or await notification handlers.</p>
      <h4>Remote candidates</h4>
      <CMention
        editMode="direct"
        options={load}
        placeholder="Type @a"
        aria-label="Type @a"
        onLoadError={() => {}}
      />
      <CSpace>
        <CButton disabled={!pending} onClick={() => settle(false)}>
          Resolve
        </CButton>
        <CButton disabled={!pending} onClick={() => settle(true)}>
          Reject
        </CButton>
      </CSpace>
      <p role="status">
        {pending ? "Pending; editing remains available" : status}
      </p>
    </CSpace>
  );
}
