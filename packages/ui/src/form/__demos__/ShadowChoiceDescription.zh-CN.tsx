import { useCallback, useId, useState } from "react";
import { createPortal } from "react-dom";

type Choice = "checkbox" | "checkbox-group" | "radio" | "radio-group";

export default function ShadowChoiceDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [kind, setKind] = useState<Choice>("checkbox");
  const [open, setOpen] = useState(false);
  const hint = useId();
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);
  const editor = {
    editMode: "click", open, onOpenChange: setOpen,
    popupContainer: shadow?.ownerDocument.body, "aria-label": "配送通知",
  } as const;
  const fields = {
    checkbox: <CCheckbox {...editor}>短信</CCheckbox>,
    "checkbox-group": <CCheckbox.Group {...editor} defaultValue={["sms"]}>
      <CCheckbox value="sms" aria-describedby={hint}>短信</CCheckbox>
      <CCheckbox value="email">邮件</CCheckbox>
    </CCheckbox.Group>,
    radio: <CRadio {...editor} value="sms" defaultValue="sms">短信</CRadio>,
    "radio-group": <CRadio.Group {...editor} defaultValue="sms">
      <CRadio value="sms" aria-describedby={hint}>短信</CRadio>
      <CRadio value="email">邮件</CRadio>
    </CRadio.Group>,
  };
  return <section>
    <label>控件 <select value={kind} onChange={event => {
      setOpen(false);
      setKind(event.currentTarget.value as Choice);
    }}>
      <option value="checkbox">复选框</option>
      <option value="checkbox-group">复选组</option>
      <option value="radio">单选框</option>
      <option value="radio-group">单选组</option>
    </select></label>
    <button type="button" onClick={() => setOpen(true)}>打开选项编辑器</button>
    <p id={hint}>短信发送到你的手机号码。</p>
    <div ref={attachShadow} />
    {shadow && createPortal(
      <CForm key={kind} layout="vertical">
        <CForm.Item label="配送通知" validateStatus="danger" help="启用配送通知前请填写接收地址。">{fields[kind]}</CForm.Item>
      </CForm>, shadow,
    )}
  </section>;
}
