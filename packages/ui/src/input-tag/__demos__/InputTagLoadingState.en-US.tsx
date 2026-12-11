import { useState } from "react";

export default function InputTagLoadingState() {
  const [busy, setBusy] = useState(false);
  return (
    <CSpace direction="column" size={12}>
      <CSpace align="center">
        <CSwitch aria-label="Loading" value={busy} onValueChange={(next) => setBusy(next === true)} />
        <span>Loading</span>
      </CSpace>
      <CInputTag
        aria-label="Delivery tags with loading"
        loading={busy}
        loadingMode="line"
        placeholder="Type a draft while loading"
        defaultValue={["Current tag"]}
      />
    </CSpace>
  );
}
