import { useEffect, useRef, useState } from "react";
import type {
  UploadFileItem,
  UploadInstance,
  UploadProps,
} from "@cedar-design/ui-react/upload";

export default function Manual() {
  const [files, setFiles] = useState<UploadFileItem[]>([]);
  const uploader = useRef<UploadInstance>(null);
  const [failOnce, setFailOnce] = useState(false);
  const timers = useRef(new Set<ReturnType<typeof setInterval>>());
  const attempts = useRef(new Map<string, number>());
  const sequence = useRef(0);

  const pending = files.some((file) => ["ready", "error", "canceled"].includes(file.status));

  useEffect(() => {
    const activeTimers = timers.current;
    const ref = uploader;
    return () => {
      ref.current?.abort();
      activeTimers.forEach((timer) => clearInterval(timer));
      activeTimers.clear();
    };
  }, []);

  function addSample() {
    const id = ++sequence.current;
    const file = new File(["Local upload example."], `example-${id}.txt`, { type: "text/plain" });
    setFiles((prev) => [
      ...prev,
      {
        uid: `sample-${id}`,
        name: file.name,
        size: file.size,
        type: file.type,
        file,
        status: "ready",
        percent: 0,
      },
    ]);
  }

  const request: NonNullable<UploadProps["request"]> = (file, { signal, onProgress }) =>
    new Promise((resolve, reject) => {
      const attempt = (attempts.current.get(file.uid) ?? 0) + 1;
      attempts.current.set(file.uid, attempt);
      const shouldReject = failOnce && attempt === 1;
      let percent = 0;
      const timer = setInterval(() => {
        percent += 10;
        onProgress(percent);
        if (percent >= 100) {
          stop();
          if (shouldReject) {
            reject(new Error("Simulated upload failure; retry to continue"));
          } else {
            resolve({ ok: true });
          }
        }
      }, 150);
      function stop() {
        clearInterval(timer);
        timers.current.delete(timer);
      }
      signal.addEventListener("abort", stop, { once: true });
      timers.current.add(timer);
    });

  return (
    <CSpace direction="column">
      <CCheckbox checked={failOnce} onChange={(next) => setFailOnce(next === true)}>
        Fail the first attempt
      </CCheckbox>
      <CUpload
        ref={uploader}
        value={files}
        onChange={setFiles}
        multiple
        autoUpload={false}
        request={request}
      />
      <CSpace wrap>
        <CButton onClick={addSample}>Add a sample</CButton>
        <CButton disabled={!pending} onClick={() => void uploader.current?.submit()}>
          Start upload
        </CButton>
      </CSpace>
      <p role="status">
        Completed: {files.filter((file) => file.status === "success").length} / {files.length}
      </p>
    </CSpace>
  );
}
