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
      id, content: "消息预览", variant, status, overlay,
      overlayStyle: { backgroundColor: `rgba(0, 0, 0, ${opacity ?? 0.6})` },
      closable: true, closeButtonAriaLabel: "关闭消息", resetOnUpdate: true,
    };
    handle.current = loading ? Message.loading({ ...options, duration: (seconds ?? 0) * 1000 }) : Message(options);
  }

  return <CSpace direction="column">
    <CRadioGroup aria-label="消息变体" value={variant} options={messageVariants.map(value => ({ label: value, value }))}
      onChange={next => setVariant(next as MessageVariant)} />
    <CRadioGroup aria-label="消息状态" value={status} options={messageStatuses.map(value => ({ label: value, value }))}
      onChange={next => setStatus(next as MessageStatus)} />
    <CCheckbox checked={loading} onChange={next => setLoading(next === true)}>显示加载图标</CCheckbox>
    {loading && <CFormItem label="加载提示时长（秒，0 表示常驻）">
      <CInputNumber aria-label="加载提示时长（秒，0 表示常驻）" min={0} step={0.5} value={seconds} onChange={setSeconds} />
    </CFormItem>}
    <CCheckbox checked={overlay} onChange={next => setOverlay(next === true)}>显示遮罩</CCheckbox>
    {overlay && <CFormItem label="遮罩不透明度">
      <CInputNumber aria-label="遮罩不透明度" min={0} max={1} step={0.1} value={opacity} onChange={setOpacity} />
    </CFormItem>}
    <CButton onClick={showMessage}>显示消息</CButton>
  </CSpace>;
}
