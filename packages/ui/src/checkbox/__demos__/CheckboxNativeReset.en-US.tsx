import { useId, useState } from "react";

export default function CheckboxNativeReset() {
  const weekdays = useId();
  const weekends = useId();
  const [summary, setSummary] = useState(false);
  const [blockReset, setBlockReset] = useState(false);

  return <section>
    <form id={weekdays} aria-label="Weekday form" onReset={event => {
      if (blockReset) event.preventDefault();
    }} />
    <form id={weekends} aria-label="Weekend form" />

    <CCheckbox.Group name="day" defaultValue={["mon"]}>
      <CCheckbox form={weekdays} value="mon">Monday</CCheckbox>
      <CCheckbox form={weekdays} value="tue">Tuesday</CCheckbox>
      <CCheckbox form={weekends} value="sat">Saturday</CCheckbox>
    </CCheckbox.Group>
    <CCheckbox form={weekdays} name="reminder" defaultChecked>Send reminders</CCheckbox>
    <CCheckbox form={weekdays} name="summary" checked={summary}
      onValueChange={next => setSummary(Boolean(next))}>Email summary</CCheckbox>
    <CCheckbox checked={blockReset} onValueChange={next => setBlockReset(next === true)}>Block weekday reset</CCheckbox>
    <CButton htmlType="reset" form={weekdays}>Reset weekdays</CButton>
    <CButton htmlType="reset" form={weekends}>Reset weekends</CButton>
  </section>;
}
