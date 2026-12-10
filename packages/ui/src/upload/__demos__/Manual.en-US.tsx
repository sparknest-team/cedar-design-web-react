import { type ComponentRef, useRef, useState } from "react";

type AttachmentItem = {
  uid: string;
  name?: string;
  size?: number;
  type?: string;
  file?: File;
  status: "ready" | "reading" | "uploading" | "success" | "error" | "canceled" | "removed";
  percent: number;
};

type RequestOptions = {
  file: AttachmentItem;
  onProgress: (event: ProgressEvent & { percent: number }) => void;
  onSuccess: (response?: unknown) => void;
  onError: (error?: unknown) => void;
};

export default function Manual() {
  const uploader = useRef<ComponentRef<typeof CUpload>>(null);
  const sequence = useRef(0);
  const attempted = useRef(new Set<string>());
  const [failFirst, setFailFirst] = useState(false);
  const [files, setFiles] = useState<AttachmentItem[]>([]);
  const pending = files.some((file) => ["ready", "canceled", "error"].includes(file.status));
  const completed = files.filter((file) => file.status === "success").length;

  function addSample() {
    const id = ++sequence.current;
    const file = new File(["Local upload example."], `example-${id}.txt`, { type: "text/plain" });
    setFiles((previous) => [
      ...previous,
      {
        uid: "sample-" + id,
        name: file.name,
        size: file.size,
        type: file.type,
        file,
        status: "ready",
        percent: 0,
      },
    ]);
  }

  function request({ file, onProgress, onError, onSuccess }: RequestOptions) {
    const reject = failFirst && !attempted.current.has(file.uid);
    attempted.current.add(file.uid);
    let percent = 0;
    const timer = window.setInterval(() => {
      percent += 10;
      onProgress(Object.assign(new ProgressEvent("progress"), { percent }));
      if (percent < 100) return;
      window.clearInterval(timer);
      if (reject) onError(new Error("Simulated upload failure. Retry to continue."));
      else onSuccess({ ok: true });
    }, 150);
    return { abort: () => window.clearInterval(timer) };
  }

  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={failFirst} onValueChange={(next) => setFailFirst(next === true)}>
        Fail the first attempt
      </CCheckbox>
      <CUpload
        ref={uploader}
        aria-label="Attachment queue"
        multiple
        value={files}
        onChange={setFiles}
        autoUpload={false}
        customRequest={request}
      />
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" onClick={addSample}>Add sample file</CButton>
        <CButton size="sm" disabled={!pending} onClick={() => void uploader.current?.submit()}>Start upload</CButton>
        <CButton
          size="sm"
          variant="outline"
          disabled={!files.some((file) => file.status === "uploading")}
          onClick={() => uploader.current?.abort()}
        >
          Cancel upload
        </CButton>
      </CSpace>
      <p role="status" style={{ margin: 0 }}>Completed {completed} / {files.length}</p>
    </CSpace>
  );
}
