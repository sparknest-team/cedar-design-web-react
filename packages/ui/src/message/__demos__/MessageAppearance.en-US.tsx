import { useEffect, useId, useRef, useState } from "react";
import Message, { messageStatuses, messageVariants, type MessageStatus, type MessageVariant } from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageAppearance() {
  const id = useId();
  const handle = useRef<ReturnType<typeof Message> | undefined>(undefined);
  useEffect(() => () => handle.current?.close(), []);
  const [variant, setVariant] = useState<MessageVariant>("default");
  const [status, setStatus] = useState<MessageStatus>("default");
  const [loading, setLoading] = useState(false);
  const [overlay, setOverlay] = useState(false);
  const [seconds, setSeconds] = useState<number | null | undefined>(3);
  const [opacity, setOpacity] = useState<number | null | undefined>(0.6);

  function showMessage() {
    const options = {
      id, content: "Message preview", variant, status, overlay,
      overlayStyle: { backgroundColor: `rgba(0, 0, 0, ${opacity ?? 0.6})` },
      closable: true, closeButtonAriaLabel: "Dismiss message", resetOnUpdate: true,
    };
    handle.current = loading ? Message.loading({ ...options, duration: (seconds ?? 0) * 1000 }) : Message(options);
  }

  return <CSpace direction="column">
    <CRadioGroup aria-label="Message variant" value={variant} options={messageVariants.map(value => ({ label: value, value }))}
      onValueChange={next => setVariant(next as MessageVariant)} />
    <CRadioGroup aria-label="Message status" value={status} options={messageStatuses.map(value => ({ label: value, value }))}
      onValueChange={next => setStatus(next as MessageStatus)} />
    <CCheckbox checked={loading} onValueChange={next => setLoading(next === true)}>Show loading icon</CCheckbox>
    {loading && <CFormItem label="Loading duration (seconds, 0 keeps the message open)">
      <CInputNumber aria-label="Loading duration (seconds, 0 keeps the message open)" min={0} step={0.5} value={seconds} onValueChange={setSeconds} />
    </CFormItem>}
    <CCheckbox checked={overlay} onValueChange={next => setOverlay(next === true)}>Show overlay</CCheckbox>
    {overlay && <CFormItem label="Overlay opacity">
      <CInputNumber aria-label="Overlay opacity" min={0} max={1} step={0.1} value={opacity} onValueChange={setOpacity} />
    </CFormItem>}
    <CButton onClick={showMessage}>Show message</CButton>
  </CSpace>;
}
