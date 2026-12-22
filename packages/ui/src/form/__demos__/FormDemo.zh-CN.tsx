import { useId, useState } from "react";
import { useFormItem } from "@cedar-design/ui-react/form";

function DeliveryNote({ id, value, onChange }: { id: string; value: string; onChange(value: string): void }) {
  const { mergedDisabled, mergedReadonly, mergedSize, mergedStatus, eventHandlers } = useFormItem();
  return (
    <CInput
      id={id}
      aria-label="配送备注"
      disabled={mergedDisabled}
      readOnly={mergedReadonly}
      size={mergedSize}
      status={mergedStatus}
      value={value}
      onBlur={eventHandlers?.onBlur}
      onValueChange={next => {
        onChange(next ?? "");
        eventHandlers?.onInput?.();
      }}
    />
  );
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
    <CSpace direction="column" align="stretch" size={16}>
      <div>
        <CButton onClick={() => setLocked(previous => !previous)}>
          {locked ? "允许编辑" : "锁定表单"}
        </CButton>
      </div>
      <CForm
        layout="horizontal"
        autoLabelWidth
        itemDivider
        labelAlign="start"
        disabled={locked}
        scrollToError="start"
        scrollToErrorOffsetY="12px"
        model={{ delivery, urgent, note }}
        onModelChange={next => {
          setDelivery(next.delivery === true);
          setUrgent(next.urgent === true);
          setNote(String(next.note ?? ""));
        }}
        onReset={() => setSaved(false)}
        onSubmitSuccess={() => setSaved(true)}
      >
        <CForm.Item field="delivery" tooltip="配送状态变化时接收通知。" label="配送通知" help="解锁后可以修改配送通知。">
          <CSwitch value={delivery} onChange={value => { setDelivery(value === true); setSaved(false); }} />
        </CForm.Item>
        <CForm.Item label="紧急通知" field="urgent" disabled={false} rules={{ type: "boolean", true: true, message: "请开启紧急通知后再保存。" }}>
          <CSwitch value={urgent} onChange={value => { setUrgent(value === true); setSaved(false); }} />
        </CForm.Item>
        <CForm.Item htmlFor={noteId} field="note" label="配送备注" validateTrigger="blur" rules={{ maxLength: 60, message: "配送备注最多可填 60 个字符。" }}>
          <DeliveryNote id={noteId} value={note} onChange={value => { setNote(value); setSaved(false); }} />
        </CForm.Item>
        <CSpace>
          <CButton htmlType="submit" status="primary">保存设置</CButton>
          <CButton htmlType="reset">重置设置</CButton>
        </CSpace>
        {saved && <p role="status">设置已保存。</p>}
      </CForm>
      <section aria-label="配送联系方式">
        <CCheckbox checked={includePhone} onValueChange={checked => setIncludePhone(checked === true)}>
          添加联系电话
        </CCheckbox>
        <CForm.Item label="配送联系方式">
          <CSpace wrap>
            <CInput type="email" aria-label={includePhone ? "电子邮箱" : undefined} />
            {includePhone && <CInput type="tel" aria-label="联系电话" />}
          </CSpace>
        </CForm.Item>
      </section>
    </CSpace>
  );
}
