import { useEffect, useRef, useState } from "react";

type AttachmentItem = {
  uid: string;
  name?: string;
  url?: string;
  status: "ready" | "reading" | "uploading" | "success" | "error" | "canceled" | "removed";
  percent: number;
};

const draft: AttachmentItem = {
  uid: "manifest",
  name: "Draft manifest.txt",
  url: "data:text/plain,draft",
  status: "success",
  percent: 100,
};
const final: AttachmentItem = { ...draft, name: "Final manifest.txt", url: "data:text/plain,final" };

export default function ReplacePendingRemoval() {
  const [files, setFiles] = useState([draft]);
  const [waiting, setWaiting] = useState<string[]>([]);
  const [removed, setRemoved] = useState("");
  const decisions = useRef(new Map<string, (allow: boolean) => void>());

  useEffect(() => {
    const pending = decisions.current;
    return () => {
      for (const resolve of pending.values()) resolve(false);
      pending.clear();
    };
  }, []);

  function approve(name: string) {
    const resolve = decisions.current.get(name);
    decisions.current.delete(name);
    setWaiting((current) => current.filter((value) => value !== name));
    resolve?.(true);
  }

  function reset() {
    for (const resolve of decisions.current.values()) resolve(false);
    decisions.current.clear();
    setWaiting([]);
    setRemoved("");
    setFiles([draft]);
  }

  return (
    <CSpace direction="column" size={12} aria-label="Replacement during removal approval">
      <CUpload
        aria-label="Manifest attachments"
        value={files}
        onValueChange={setFiles}
        showUploadButton={false}
        showPreviewButton={false}
        beforeRemove={(file) =>
          new Promise<boolean>((resolve) => {
            const name = file.name ?? "";
            decisions.current.set(name, resolve);
            setWaiting((current) => [...current, name]);
          })
        }
        onRemove={(file) => setRemoved(file.name ?? "")}
      />
      <CSpace wrap size={8}>
        <CButton size="sm" disabled={files[0] !== draft} onClick={() => setFiles([final])}>
          Replace with final manifest
        </CButton>
        {waiting.map((name) => (
          <CButton size="sm" status="danger" key={name} onClick={() => approve(name)}>
            Approve removal of {name}
          </CButton>
        ))}
        <CButton size="sm" variant="outline" onClick={reset}>
          Reset example
        </CButton>
      </CSpace>
      <p style={{ margin: 0 }}>
        <output aria-label="Removal result">Removed: {removed || "None"}</output>
      </p>
    </CSpace>
  );
}
