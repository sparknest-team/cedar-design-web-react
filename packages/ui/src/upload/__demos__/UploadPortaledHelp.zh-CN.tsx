import { useId, useState } from "react";
import { createPortal } from "react-dom";

export default function UploadPortaledHelp() {
  const helpId = useId();
  const [helpPanel, setHelpPanel] = useState<HTMLElement | null>(null);
  const [approval, setApproval] = useState<() => Promise<void>>();

  return (
    <CSpace direction="column" size={12} aria-label="收据附件选择审批">
      <CUpload
        accept=".pdf"
        aria-describedby={helpId}
        requestChoose={(choose) => {
          setApproval(() => choose);
        }}
        renderTrigger={() => (
          <>
            <span>选择收据</span>
            {helpPanel && createPortal(<p id={helpId}>收据附件须为 PDF 文件。</p>, helpPanel)}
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
            打开文件选择器
          </CButton>
          <CButton size="sm" variant="outline" onClick={() => setApproval(undefined)}>
            取消选择
          </CButton>
        </CSpace>
      )}
    </CSpace>
  );
}
