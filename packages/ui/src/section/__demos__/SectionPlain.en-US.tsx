export default function SectionPlain() {
  return (
    <CSection
      variant="plain"
      title="Member permissions"
      description="Permission changes apply to all project members."
    >
      <dl>
        <dt>Administrator</dt>
        <dd>Manage members and project settings</dd>
        <dt>Member</dt>
        <dd>View the project and update tasks</dd>
      </dl>
    </CSection>
  );
}
