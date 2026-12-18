import { useCallback, useState } from "react";
import { createPortal } from "react-dom";

type Editor = "slider" | "note" | "code" | "upload" | "rating" | "alerts";

export default function ShadowEditorDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [editor, setEditor] = useState<Editor>();
  const [error, setError] = useState(false);
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);

  function openSlider(showError: boolean) {
    setError(showError);
    setEditor("slider");
  }

  function changeOpen(target: Editor, next: boolean) {
    setEditor(current => next ? target : current === target ? undefined : current);
  }

  return (
    <section>
      <button type="button" onClick={() => openSlider(false)}>Open slider with help</button>
      <button type="button" onClick={() => openSlider(true)}>Open slider with error</button>
      <button type="button" onClick={() => setEditor("note")}>Open delivery note with error</button>
      <button type="button" onClick={() => setEditor("code")}>Open pickup code with error</button>
      <button type="button" onClick={() => setEditor("upload")}>Open receipt upload with error</button>
      <button type="button" onClick={() => setEditor("rating")}>Open delivery rating with error</button>
      <button type="button" onClick={() => setEditor("alerts")}>Open delivery alerts with error</button>
      <div ref={attachShadow} />
      {shadow && createPortal(
        <CForm layout="vertical">
          <CForm.Item
            label="Budget range"
            validateStatus={error ? "danger" : undefined}
            help={error ? "The maximum budget exceeds the approval limit." : "Choose the budget range for this quarter."}
          >
            <CSlider
              range
              showInput
              showTooltip={false}
              ariaLabel={["Minimum budget", "Maximum budget"]}
              defaultValue={[20, 60]}
              editMode="click"
              open={editor === "slider"}
              onOpenChange={next => changeOpen("slider", next)}
              popupContainer={shadow.ownerDocument.body}
            />
          </CForm.Item>
          <CForm.Item label="Delivery note" validateStatus="danger" help="Add a pickup contact to the delivery note.">
            <CInput aria-label="Delivery note" defaultValue="Dock 4, after 10 a.m." editMode="click"
              open={editor === "note"} onOpenChange={next => changeOpen("note", next)} popupContainer={shadow.ownerDocument.body} />
          </CForm.Item>
          <CForm.Item label="Pickup code" validateStatus="danger" help="The code has expired. Request a new code.">
            <CVerificationCode aria-label="Pickup code" length={4} editMode="click"
              open={editor === "code"} onOpenChange={next => changeOpen("code", next)} popupContainer={shadow.ownerDocument.body} />
          </CForm.Item>
          <CForm.Item label="Receipt upload" validateStatus="danger" help="Attach the receipt to submit this request.">
            <CUpload aria-label="Receipt upload" autoUpload={false} editMode="click"
              open={editor === "upload"} onOpenChange={next => changeOpen("upload", next)} popupContainer={shadow.ownerDocument.body} />
          </CForm.Item>
          <CForm.Item label="Delivery rating" validateStatus="danger" help="Review the rating before submitting.">
            <CRate aria-label="Delivery rating" defaultValue={2} editMode="click"
              open={editor === "rating"} onOpenChange={next => changeOpen("rating", next)} popupContainer={shadow.ownerDocument.body} />
          </CForm.Item>
          <CForm.Item label="Delivery alerts" validateStatus="danger" help="Add a destination before enabling delivery alerts.">
            <CSwitch aria-label="Delivery alerts" defaultValue={false} editMode="click"
              open={editor === "alerts"} onOpenChange={next => changeOpen("alerts", next)} popupContainer={shadow.ownerDocument.body} />
          </CForm.Item>
        </CForm>,
        shadow,
      )}
    </section>
  );
}
