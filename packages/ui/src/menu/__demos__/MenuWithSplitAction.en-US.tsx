import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function MenuWithSplitAction() {
  const [last, setLast] = useState("");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <CSplitButton onClick={() => setLast("Download CSV")} triggerButtonProps={{ "aria-label": "Other download formats" }}
          content={<>
            <CMenu.Option value="pdf" label="Download PDF" />
            <CMenu.Option value="tsv" label="Download TSV" />
          </>} onSelect={(_, option) => setLast(String(option.label))}>
          Download CSV
        </CSplitButton>
        <output aria-live="polite">{last}</output>
      </div>
    </CConfigProvider>
  );
}
