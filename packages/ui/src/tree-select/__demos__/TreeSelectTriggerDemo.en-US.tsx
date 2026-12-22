const warehouses = [
  { value: "north", label: "North warehouse" },
  { value: "south", label: "South warehouse" },
];

export default function WarehousePicker() {
  return <CTreeSelect data={warehouses} aria-label="Change receiving warehouse"
    triggerProps={{ placement: "bottom-start", autoFitPopupMinWidth: true }}
    renderTrigger={({text, triggerProps}) =>
      <CButton size="sm" {...triggerProps}>{text || "Choose a warehouse"}</CButton>} />;
}
