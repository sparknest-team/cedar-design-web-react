import { useId, useState } from "react";

export default function CheckboxNativeReset() {
  const weekdays = useId();
  const weekends = useId();
  const [summary, setSummary] = useState(false);
  const [blockReset, setBlockReset] = useState(false);

  return <section>
    <form id={weekdays} aria-label="工作日表单" onReset={event => {
      if (blockReset) event.preventDefault();
    }} />
    <form id={weekends} aria-label="周末表单" />

    <CCheckbox.Group name="day" defaultValue={["mon"]}>
      <CCheckbox form={weekdays} value="mon">周一</CCheckbox>
      <CCheckbox form={weekdays} value="tue">周二</CCheckbox>
      <CCheckbox form={weekends} value="sat">周六</CCheckbox>
    </CCheckbox.Group>
    <CCheckbox form={weekdays} name="reminder" defaultChecked>发送提醒</CCheckbox>
    <CCheckbox form={weekdays} name="summary" checked={summary}
      onValueChange={next => setSummary(Boolean(next))}>邮件摘要</CCheckbox>
    <CCheckbox checked={blockReset} onValueChange={next => setBlockReset(next === true)}>阻止工作日重置</CCheckbox>
    <CButton htmlType="reset" form={weekdays}>重置工作日</CButton>
    <CButton htmlType="reset" form={weekends}>重置周末</CButton>
  </section>;
}
