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
  ready: "待上传",
  uploading: "上传中",
  canceled: "已取消",
  error: "上传失败",
  success: "上传成功",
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
    else pending.onError(new Error("模拟上传失败"));
  }

  return (
    <CSpace direction="column" size={12} aria-label="暂停与重试上传">
      <p style={{ margin: 0 }}>本示例使用 React 19.2 的 Activity，上传请求由浏览器模拟。</p>
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" onClick={() => setVisible((show) => !show)}>
          {visible ? "隐藏上传区" : "恢复上传区"}
        </CButton>
        <CButton size="sm" variant="outline" disabled={!aborts} onClick={() => old.current?.onSuccess({ stale: true })}>
          模拟旧请求成功
        </CButton>
        <CButton size="sm" variant="outline" disabled={!waiting} onClick={() => finish(false)}>
          模拟失败
        </CButton>
        <CButton size="sm" disabled={!waiting} onClick={() => finish(true)}>
          模拟完成
        </CButton>
      </CSpace>
      <p role="status" style={{ margin: 0 }}>请求数 {requests} · 取消数 {aborts} · 成功数 {saved}</p>
      <Activity mode={visible ? "visible" : "hidden"}>
        <CSpace direction="column" size={8}>
          <div>
            <CButton size="sm" onClick={() => void uploader.current?.submit()}>开始上传</CButton>
          </div>
          <CUpload
            aria-label="待上传附件"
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
                  <CButton size="xs" variant="outline" onClick={() => void retry()}>重试上传</CButton>
                )}
              </CSpace>
            )}
          />
        </CSpace>
      </Activity>
    </CSpace>
  );
}
