export default function NotificationChannels() {
  return <CCheckbox.Group
    aria-label="通知方式"
    editMode="click"
    clearable
    defaultValue={["email"]}
    options={[
      {value: "email", label: "电子邮件"},
      {value: "sms", label: "短信"},
    ]}
  />;
}
