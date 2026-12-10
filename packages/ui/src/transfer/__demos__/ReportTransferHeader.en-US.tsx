const reports = [
  { value: "sales", label: "Store sales" },
  { value: "stock", label: "Daily inventory" },
  { value: "returns", label: "Returns" },
  { value: "late", label: "Late deliveries" },
];

export default function ReportTransferHeader() {
  return (
    <CTransfer
      data={reports}
      defaultValue={[{ value: "sales" }]}
      renderSourceTitle={({ checked, indeterminate, countSelected, countTotal, onSelectAllChange }) => (
        <CCheckbox checked={checked} indeterminate={indeterminate} onChange={(value) => onSelectAllChange(value === true)}>
          Available reports ({countSelected}/{countTotal})
        </CCheckbox>
      )}
      renderTargetTitle={({ countSelected, onClear }) => (
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span>Selected ({countSelected})</span>
          <CButton size="xs" disabled={!countSelected} onClick={onClear}>
            Clear selected
          </CButton>
        </div>
      )}
    />
  );
}
