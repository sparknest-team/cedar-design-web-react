import { Activity, type ComponentRef, useRef, useState } from "react";

type RequestOptions = {
  onSuccess: (response?: unknown) => void;
  onError: (error?: unknown) => void;
};

const shipment = {
  uid: "dispatch",
  name: "dispatch.txt",
  status: "ready" as const,
  percent: 0,
};

const labels: Record<string, string> = {
  ready: "Ready",
  uploading: "Uploading",
  canceled: "Cancelled",
  error: "Upload failed",
  success: "Uploaded",
};

export default function UploadPauseAndRetry() {
  const [visible, setVisible] = useState(true);
  const [requests, setRequests] = useState(0);
  const [aborts, setAborts] = useState(0);
  const [waiting, setWaiting] = useState(false);
  const [saved, setSaved] = useState(0);
  const uploader = useRef<ComponentRef<typeof CUpload>>(null);
  const current = useRef<RequestOptions | null>(null);
  const old = useRef<RequestOptions | null>(null);

  function request(options: RequestOptions) {
    current.current = options;
    setRequests((count) => count + 1);
    setWaiting(true);
    return {
      abort() {
        old.current = options;
        current.current = null;
        setAborts((count) => count + 1);
        setWaiting(false);
      },
    };
  }

  function finish(success: boolean) {
    const pending = current.current;
    if (!pending) return;
    current.current = null;
    setWaiting(false);
    if (success) pending.onSuccess({ saved: true });
    else pending.onError(new Error("Simulated upload failure"));
  }

  return (
    <CSpace direction="column" size={12} aria-label="Pause and retry upload">
      <p style={{ margin: 0 }}>This example uses Activity from React 19.2. Upload requests are simulated in the browser.</p>
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" onClick={() => setVisible((show) => !show)}>
          {visible ? "Hide upload area" : "Show upload area"}
        </CButton>
        <CButton size="sm" variant="outline" disabled={!aborts} onClick={() => old.current?.onSuccess({ stale: true })}>
          Simulate a stale success
        </CButton>
        <CButton size="sm" variant="outline" disabled={!waiting} onClick={() => finish(false)}>
          Simulate failure
        </CButton>
        <CButton size="sm" disabled={!waiting} onClick={() => finish(true)}>
          Simulate completion
        </CButton>
      </CSpace>
      <p role="status" style={{ margin: 0 }}>Requests {requests} · Cancellations {aborts} · Successes {saved}</p>
      <Activity mode={visible ? "visible" : "hidden"}>
        <CSpace direction="column" size={8}>
          <div>
            <CButton size="sm" onClick={() => void uploader.current?.submit()}>Start upload</CButton>
          </div>
          <CUpload
            aria-label="Attachment queue"
            ref={uploader}
            autoUpload={false}
            defaultValue={[shipment]}
            customRequest={request}
            onSuccess={() => setSaved((count) => count + 1)}
            renderItem={({ file, retry }) => (
              <CSpace align="center" size={8}>
                <span>
                  {file.name} · <span role="status">{labels[file.status] ?? file.status}</span>
                </span>
                {(file.status === "canceled" || file.status === "error") && (
                  <CButton size="xs" variant="outline" onClick={() => void retry()}>Retry upload</CButton>
                )}
              </CSpace>
            )}
          />
        </CSpace>
      </Activity>
    </CSpace>
  );
}
