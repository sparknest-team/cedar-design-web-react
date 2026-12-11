import { useId, useState } from "react";
import { createPortal } from "react-dom";

export default function UploadPortaledHelp() {
  const helpId = useId();
  const [helpPanel, setHelpPanel] = useState<HTMLElement | null>(null);
  const [approval, setApproval] = useState<() => Promise<void>>();

  return (
    <CSpace direction="column" size={12} aria-label="Receipt upload with approval">
      <CUpload
        accept=".pdf"
        aria-describedby={helpId}
        requestChoose={(choose) => {
          setApproval(() => choose);
        }}
        renderTrigger={() => (
          <>
            <span>Choose receipt</span>
            {helpPanel && createPortal(<p id={helpId}>Receipt attachments must be PDFs.</p>, helpPanel)}
          </>
        )}
      />
      <aside ref={setHelpPanel} />
      {approval && (
        <CSpace wrap size={8}>
          <CButton
            size="sm"
            onClick={() => {
              setApproval(undefined);
              void approval();
            }}
          >
            Open file picker
          </CButton>
          <CButton size="sm" variant="outline" onClick={() => setApproval(undefined)}>
            Cancel selection
          </CButton>
        </CSpace>
      )}
    </CSpace>
  );
}
