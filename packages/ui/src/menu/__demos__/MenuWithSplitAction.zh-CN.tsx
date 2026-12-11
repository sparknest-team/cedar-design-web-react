import { useState } from "react";

export default function MenuWithSplitAction() {
  const [last, setLast] = useState("");
  return (
    <div>
      <CSplitButton onClick={() => setLast("下载 CSV")} triggerButtonProps={{ "aria-label": "其他下载格式" }}
        content={<>
          <CMenu.Option value="pdf" label="下载 PDF" />
          <CMenu.Option value="tsv" label="下载 TSV" />
        </>} onSelect={(_, option) => setLast(String(option.label))}>
        下载 CSV
      </CSplitButton>
      <output aria-live="polite">{last}</output>
    </div>
  );
}
