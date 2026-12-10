import { useEffect, useRef, useState } from "react";

const receipt = {
  uid: "receipt",
  name: "Receipt.pdf",
  status: "success" as const,
  percent: 100,
};

export default function ReceiptRemoval() {
  const [confirming, setConfirming] = useState(false);
  const decision = useRef<((remove: boolean) => void) | null>(null);
  useEffect(() => () => decision.current?.(false), []);

  function beforeRemove() {
    setConfirming(true);
    return new Promise<boolean>((resolve) => {
      decision.current = resolve;
    });
  }
  function finish(remove: boolean) {
    decision.current?.(remove);
    decision.current = null;
    setConfirming(false);
  }
  return (
    <CSpace direction="column" size={12}>
      <CUpload aria-label="Expense receipt" defaultValue={[receipt]} showUploadButton={false} beforeRemove={beforeRemove} />
      {confirming && (
        <fieldset style={{ display: "grid", gap: 8 }}>
          <legend>Remove this attachment?</legend>
          <CSpace size={8}>
            <CButton size="sm" status="danger" onClick={() => finish(true)}>
              Remove attachment
            </CButton>
            <CButton size="sm" variant="outline" onClick={() => finish(false)}>
              Keep attachment
            </CButton>
          </CSpace>
        </fieldset>
      )}
    </CSpace>
  );
}
