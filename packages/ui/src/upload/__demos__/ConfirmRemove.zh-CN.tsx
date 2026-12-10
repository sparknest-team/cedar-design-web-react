import { useEffect, useRef, useState } from "react";

const map =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e1f3ec"/><path d="M10 65h45V20h50" stroke="#266050" stroke-width="5" fill="none"/></svg>',
  );

const sampleItems = [
  { uid: "example", name: "路线图.svg", type: "image/svg+xml", url: map, status: "success" as const, percent: 100 },
];

export default function ConfirmRemove() {
  const [open, setOpen] = useState(false);
  const decision = useRef<((remove: boolean) => void) | null>(null);
  useEffect(() => () => decision.current?.(false), []);
  function finish(remove: boolean) {
    decision.current?.(remove);
    decision.current = null;
    setOpen(false);
  }
  return (
    <section>
      <CUpload
        aria-label="报销附件"
        defaultValue={sampleItems}
        showUploadButton={false}
        beforeRemove={() => {
          setOpen(true);
          return new Promise<boolean>((resolve) => {
            decision.current = resolve;
          });
        }}
      />
      <CDialog
        title="确认移除附件"
        open={open}
        footer={false}
        onOpenChange={(value) => {
          if (!value) finish(false);
        }}
      >
        <CSpace size={8}>
          <CButton variant="outline" onClick={() => finish(false)}>保留附件</CButton>
          <CButton status="danger" onClick={() => finish(true)}>确认移除</CButton>
        </CSpace>
      </CDialog>
    </section>
  );
}
