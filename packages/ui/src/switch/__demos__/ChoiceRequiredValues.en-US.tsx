import { useState } from "react";

export default function ChoiceRequiredValues() {
  const [accepted, setAccepted] = useState(false);
  const [channel, setChannel] = useState(0);
  const [reminders, setReminders] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <section aria-label="Confirm delivery preferences">
      <CForm model={{ accepted, channel, reminders }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved(true)}>
        <CForm.Item field="accepted" label="Delivery terms" required validateTrigger={[]}>
          <CCheckbox checked={accepted} onValueChange={value => setAccepted(value === true)}
            editMode="direct" emptyValues={[false]}>Accept the delivery terms</CCheckbox>
        </CForm.Item>
        <CForm.Item field="channel" label="Notification channel" required validateTrigger={[]}>
          <CRadio.Group value={channel} onValueChange={value => setChannel(Number(value))}
            editMode="direct" emptyValues={[0]}>
            <CRadio value={0}>Unassigned</CRadio>
            <CRadio value={1}>Email</CRadio>
          </CRadio.Group>
        </CForm.Item>
        <CForm.Item field="reminders" label="Delivery reminders" required validateTrigger={[]}>
          <CSwitch value={reminders} onValueChange={value => setReminders(value === true)}
            editMode="direct" emptyValues={[false]} aria-label="Enable delivery reminders" />
        </CForm.Item>
        <CButton htmlType="submit">Save delivery preferences</CButton>
      </CForm>
      <p>Save status <output>{saved ? "Saved" : "Pending"}</output></p>
    </section>
  );
}
