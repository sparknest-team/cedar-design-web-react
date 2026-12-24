const data = Array.from({ length: 8 }, (_, index) => ({
  value: `option${index + 1}`,
  label: `Option ${index + 1}`,
}));

const value = [{ value: "option1" }, { value: "option3" }, { value: "option5" }];

const styleHeader = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  paddingRight: 8,
} as const;

export default function ReportTransferHeader() {
  return (
    <CTransfer
      data={data}
      defaultValue={value}
      renderSourceTitle={({ countTotal, countSelected, checked, indeterminate, onSelectAllChange }) => (
        <div style={styleHeader}>
          <span>
            Source Title {countSelected}-{countTotal}
          </span>
          <CCheckbox
            aria-label="Select all"
            checked={checked}
            indeterminate={indeterminate}
            onValueChange={(next) => onSelectAllChange(next === true)}
          />
        </div>
      )}
      renderTargetTitle={({ countTotal, countSelected, onClear }) => (
        <div style={styleHeader}>
          <span>
            Target Title {countSelected}-{countTotal}
          </span>
          <CIconDelete onClick={onClear} style={{ cursor: "pointer" }} />
        </div>
      )}
    />
  );
}
