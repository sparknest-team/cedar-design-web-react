import { useId, useState } from "react";
import { useFormItem } from "@cedar-design/ui-react/form";

function DeliveryNote({ id, value, onChange }: { id: string; value: string; onChange(value: string): void }) {
  const { mergedDisabled, mergedReadonly, mergedStatus, eventHandlers } = useFormItem();
  return <input id={id} aria-label="配送备注" disabled={mergedDisabled} readOnly={mergedReadonly}
    aria-invalid={mergedStatus === "danger" || undefined} value={value} onBlur={eventHandlers?.onBlur}
    onChange={event => { onChange(event.currentTarget.value); eventHandlers?.onInput?.(event); }} />;
}

export default function NotificationSettings() {
  const [includePhone, setIncludePhone] = useState(false);
  const noteId = useId();
  const [locked, setLocked] = useState(true);
  const [delivery, setDelivery] = useState(false);
  const [urgent, setUrgent] = useState(true);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);
  return (
    <section>
      <button type="button" onClick={() => setLocked(previous => !previous)}>
        {locked ? "允许编辑" : "锁定表单"}
      </button>
      <CForm layout="horizontal" autoLabelWidth itemDivider labelAlign="start" disabled={locked} scrollToError="start" scrollToErrorOffsetY="12px" model={{ delivery, urgent, note }}
        onModelChange={next => { setDelivery(next.delivery === true); setUrgent(next.urgent === true); setNote(String(next.note ?? "")); }}
        onReset={() => setSaved(false)} onSubmitSuccess={() => setSaved(true)}>
        <CForm.Item field="delivery" tooltip="配送状态变化时接收通知。" label="配送通知" help="解锁后可以修改配送通知。">
          <CSwitch value={delivery} onChange={value => { setDelivery(value === true); setSaved(false); }} />
        </CForm.Item>
        <CForm.Item label="紧急通知" field="urgent" disabled={false} rules={{ type: "boolean", true: true, message: "请开启紧急通知后再保存。" }}>
          <CSwitch value={urgent} onChange={value => { setUrgent(value === true); setSaved(false); }} />
        </CForm.Item>
        <CForm.Item htmlFor={noteId} field="note" label="配送备注" validateTrigger="blur" rules={{ maxLength: 60, message: "配送备注最多可填 60 个字符。" }}>
          <DeliveryNote id={noteId} value={note} onChange={value => { setNote(value); setSaved(false); }} />
        </CForm.Item>
        <button type="submit">保存设置</button>
        <button type="reset">重置设置</button>
        {saved && <p role="status">设置已保存。</p>}
      </CForm>
      <section aria-label="配送联系方式">
        <label><input type="checkbox" checked={includePhone} onChange={event => setIncludePhone(event.target.checked)}/> 添加联系电话</label>
        <CForm.Item label="配送联系方式">
          <input type="email" aria-label={includePhone ? "电子邮箱" : undefined}/>
          {includePhone && <input type="tel" aria-label="联系电话"/>}
        </CForm.Item>
      </section>
    </section>
  );
}
