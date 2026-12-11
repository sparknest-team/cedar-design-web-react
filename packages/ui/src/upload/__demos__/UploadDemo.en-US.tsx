import { useState } from "react";

type AttachmentItem = {
  uid: string;
  name?: string;
  status: "ready" | "reading" | "uploading" | "success" | "error" | "canceled" | "removed";
  percent: number;
};

export default function ExpenseAttachments() {
  const [files, setFiles] = useState<AttachmentItem[]>([]);
  const [reading, setReading] = useState(false);
  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={reading} onValueChange={(next) => setReading(next === true)}>
        Review attachments
      </CCheckbox>
      <CUpload
        aria-label="Expense attachments"
        value={files}
        onChange={setFiles}
        accept=".pdf,image/*"
        readPretty={reading}
        emptyText="No attachments"
        multiple
        maxFiles={3}
        autoUpload={false}
        listType="picture"
        initialTriggerInteractive
        renderTrigger={({ chooseFile, disabled }) => (
          <CButton variant="outline" disabled={disabled} onClick={chooseFile}>
            Choose expense attachments
          </CButton>
        )}
      />
      <output>Selected attachments: {files.length} / 3</output>
    </CSpace>
  );
}
