import { useState } from "react";

type RejectedItem = { file: File; reason: string };

const reasons: Record<string, string> = {
  accept: "Images only",
  "before-add": "File was rejected",
  "before-read": "Reading was declined",
  "max-file-size": "Maximum 2 MiB per image",
  "max-total-size": "Total size limit exceeded",
  "max-files": "At most three images",
  "read-error": "Reading failed",
};

export default function Validation() {
  const [rejected, setRejected] = useState<RejectedItem[]>([]);
  return (
    <CSpace direction="column" size={12}>
      <CUpload
        aria-label="Image attachments"
        accept="image/*"
        multiple
        draggable
        maxFiles={3}
        maxFileSize={2 * 1024 * 1024}
        listType="picture"
        autoUpload={false}
        onRejected={setRejected}
      />
      <output aria-live="polite">{rejected.map(({ file, reason }) => file.name + ": " + (reasons[reason] ?? reason)).join(" · ")}</output>
    </CSpace>
  );
}
