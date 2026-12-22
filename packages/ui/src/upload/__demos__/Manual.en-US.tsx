import { useEffect, useRef, useState } from "react";
import type {
  UploadCustomRequest,
  UploadFileItem,
  UploadInstance,
  UploadProgressEvent,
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

  const request: UploadCustomRequest = ({ file, onProgress, onSuccess, onError }) => {
    const attempt = (attempts.current.get(file.uid) ?? 0) + 1;
    attempts.current.set(file.uid, attempt);
    const reject = failOnce && attempt === 1;
    let percent = 0;
    const timer = setInterval(() => {
      percent += 10;
      onProgress({ percent } as UploadProgressEvent);
      if (percent >= 100) {
        stop();
        if (reject) {
          onError(new Error("Simulated upload failure; retry to continue"));
        } else {
          onSuccess({ ok: true });
        }
      }
    }, 150);
    function stop() {
      clearInterval(timer);
      timers.current.delete(timer);
    }
    timers.current.add(timer);
    return { abort: stop };
  };

  return (
    <CSpace direction="column">
      <CCheckbox checked={failOnce} onValueChange={(next) => setFailOnce(next === true)}>
        Fail the first attempt
      </CCheckbox>
      <CUpload
        ref={uploader}
        value={files}
        onValueChange={setFiles}
        multiple
        autoUpload={false}
        customRequest={request}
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
