import { useState } from "react";

export default function Advanced() {
  const [footerHiddenOpen, setFooterHiddenOpen] = useState(false);
  const [titleHiddenOpen, setTitleHiddenOpen] = useState(false);
  const [customBodyOpen, setCustomBodyOpen] = useState(false);
  const [unmountOpen, setUnmountOpen] = useState(false);

  return (
    <>
      <CSpace>
        <CButton onClick={() => setFooterHiddenOpen(true)}>Hide Footer</CButton>
        <CButton onClick={() => setTitleHiddenOpen(true)}>Hide Title</CButton>
        <CButton onClick={() => setCustomBodyOpen(true)}>Custom Body</CButton>
        <CButton onClick={() => setUnmountOpen(true)}>Unmount on Close</CButton>
      </CSpace>
      <CDialog
        open={footerHiddenOpen}
        onOpenChange={setFooterHiddenOpen}
        footer={false}
        status="info"
        title="Read Only"
        message="This dialog intentionally has no footer actions."
      />
      <CDialog
        open={titleHiddenOpen}
        onOpenChange={setTitleHiddenOpen}
        hideTitle
        aria-label="Dialog without a visible title"
        status="warning"
        message="Use aria-label when the visible title is hidden."
      />
      <CDialog
        open={customBodyOpen}
        onOpenChange={setCustomBodyOpen}
        status="info"
        title="Custom Body"
        message="The body supports custom alignment, classes, and inline styles."
        messageAlign="center"
        bodyClass="dialog-demo__body--custom"
        bodyStyle={{
          padding: "16px 20px",
          background: "rgba(22, 93, 255, 0.08)",
          borderRadius: 8,
          fontWeight: 500,
        }}
      />
      <CDialog open={unmountOpen} onOpenChange={setUnmountOpen} unmountOnClose title="Unmount on Close">
        This content is removed from the DOM after the close transition.
      </CDialog>
    </>
  );
}
