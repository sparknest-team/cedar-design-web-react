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
  name: "清单草稿.txt",
  url: "data:text/plain,draft",
  status: "success",
  percent: 100,
};
const final: AttachmentItem = { ...draft, name: "正式清单.txt", url: "data:text/plain,final" };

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
    <CSpace direction="column" size={12} aria-label="删除确认期间替换附件">
      <CUpload
        aria-label="清单附件"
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
          替换为正式清单
        </CButton>
        {waiting.map((name) => (
          <CButton size="sm" status="danger" key={name} onClick={() => approve(name)}>
            确认删除 {name}
          </CButton>
        ))}
        <CButton size="sm" variant="outline" onClick={reset}>
          重置示例
        </CButton>
      </CSpace>
      <p style={{ margin: 0 }}>
        <output aria-label="删除结果">已删除： {removed || "无"}</output>
      </p>
    </CSpace>
  );
}
