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
          <span>Delivery distance</span>
          {helpPanel && createPortal(<span id={helpId}>Distance is rounded to the nearest kilometre.</span>, helpPanel)}
        </>}>
          <CSlider id={sliderId} aria-describedby={helpId} defaultValue={3} max={10} />
        </CForm.Item>
      </CForm>
      <aside ref={setHelpPanel} />
    </section>
  );
}
