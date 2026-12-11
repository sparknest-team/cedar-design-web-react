const reports = [
  { value: "sales", label: "门店销售" },
  { value: "stock", label: "库存日报" },
  { value: "returns", label: "退货清单" },
  { value: "late", label: "延迟配送" },
];

export default function ReportTransferHeader() {
  return (
    <CTransfer data={reports} defaultValue={[{ value: "sales" }]}
      renderSourceTitle={({ checked, indeterminate, countSelected, countTotal, onSelectAllChange }) => (
        <CCheckbox checked={checked} indeterminate={indeterminate}
          onChange={value => onSelectAllChange(value === true)}>
          可选报表 ({countSelected}/{countTotal})
        </CCheckbox>
      )}
      renderTargetTitle={({ countSelected, onClear }) => (
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span>已选 ({countSelected})</span>
          <CButton size="xs" disabled={!countSelected} onClick={onClear}>清空已选</CButton>
        </div>
      )} />
  );
}
