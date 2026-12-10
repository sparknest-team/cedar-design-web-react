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
        查看附件清单
      </CCheckbox>
      <CUpload
        aria-label="报销附件"
        value={files}
        onChange={setFiles}
        accept=".pdf,image/*"
        readPretty={reading}
        emptyText="暂无附件"
        multiple
        maxFiles={3}
        autoUpload={false}
        listType="picture"
        initialTriggerInteractive
        renderTrigger={({ chooseFile, disabled }) => (
          <CButton variant="outline" disabled={disabled} onClick={chooseFile}>
            选择报销附件
          </CButton>
        )}
      />
      <output>已选附件数: {files.length} / 3</output>
    </CSpace>
  );
}
