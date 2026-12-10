import { useId, useState } from "react";
import { createPortal } from "react-dom";

export default function FormPortalSliderLabel() {
  const sliderId = useId();
  const helpId = useId();
  const [helpPanel, setHelpPanel] = useState<HTMLElement | null>(null);

  return (
    <section>
      <CForm>
        <CForm.Item htmlFor={sliderId} label={<>
          <span>配送距离</span>
          {helpPanel && createPortal(<span id={helpId}>配送距离四舍五入到整公里。</span>, helpPanel)}
        </>}>
          <CSlider id={sliderId} aria-describedby={helpId} defaultValue={3} max={10} />
        </CForm.Item>
      </CForm>
      <aside ref={setHelpPanel} />
    </section>
  );
}
