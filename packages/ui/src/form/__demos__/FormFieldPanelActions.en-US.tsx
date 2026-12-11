export default function FormFieldPanelActions() {
  return (
    <CSpace direction="column" size={16}>
      <CDatePicker defaultValue="2026-10-20 09:30:00" showTime disableConfirm={false} />
      <CDatePicker
        defaultValue="2026-10-20 09:30:00"
        showTime
        disableConfirm={false}
        actions={({ selectNow, nowDisabled, confirm, disabled }) => (
          <>
            <CButton variant="text" disabled={nowDisabled} onClick={selectNow}>
              Now
            </CButton>
            <CButton disabled={disabled} onClick={confirm}>
              Done
            </CButton>
          </>
        )}
      />
    </CSpace>
  );
}
