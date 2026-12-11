export default function NotificationChannels() {
  return <CCheckbox.Group
    aria-label="Notification channels"
    editMode="click"
    clearable
    defaultValue={["email"]}
    options={[
      {value: "email", label: "Email"},
      {value: "sms", label: "Text message"},
    ]}
  />;
}
