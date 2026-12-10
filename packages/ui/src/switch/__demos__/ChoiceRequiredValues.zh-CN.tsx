import { useState } from "react";

export default function ChoiceRequiredValues() {
  const [accepted, setAccepted] = useState(false);
  const [channel, setChannel] = useState(0);
  const [reminders, setReminders] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <section aria-label="确认配送偏好">
      <CForm model={{ accepted, channel, reminders }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved(true)}>
        <CForm.Item field="accepted" label="配送条款" required validateTrigger={[]}>
          <CCheckbox checked={accepted} onValueChange={value => setAccepted(value === true)}
            editMode="direct" emptyValues={[false]}>接受配送条款</CCheckbox>
        </CForm.Item>
        <CForm.Item field="channel" label="通知渠道" required validateTrigger={[]}>
          <CRadio.Group value={channel} onValueChange={value => setChannel(Number(value))}
            editMode="direct" emptyValues={[0]}>
            <CRadio value={0}>未设置</CRadio>
            <CRadio value={1}>电子邮件</CRadio>
          </CRadio.Group>
        </CForm.Item>
        <CForm.Item field="reminders" label="配送提醒" required validateTrigger={[]}>
          <CSwitch value={reminders} onValueChange={value => setReminders(value === true)}
            editMode="direct" emptyValues={[false]} aria-label="开启配送提醒" />
        </CForm.Item>
        <CButton htmlType="submit">保存配送偏好</CButton>
      </CForm>
      <p>保存状态 <output>{saved ? "已保存" : "待确认"}</output></p>
    </section>
  );
}
