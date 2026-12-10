import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

export default function DynamicTimeSteps() {
  const [value, setValue] = useState<TimeValue>("09:30:00");
  const [coarse, setCoarse] = useState(false);
  const [twelveHours, setTwelveHours] = useState(false);
  const [blockAfternoon, setBlockAfternoon] = useState(false);
  const [accept, setAccept] = useState(true);
  const [proposals, setProposals] = useState(0);
  const rules = {
    format: "HH:mm:ss",
    use12Hours: twelveHours,
    step: { hour: twelveHours ? 5 : 1, minute: coarse ? 30 : 15, second: 10 },
    disabledHours: () => (blockAfternoon ? [15] : []),
  };

  function propose(next: TimeValue) {
    setProposals((count) => count + 1);
    if (accept) setValue(next);
  }
  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={twelveHours} onValueChange={(next) => setTwelveHours(next === true)}>
        12-hour panel with five-hour steps
      </CCheckbox>
      <CCheckbox checked={coarse} onValueChange={(next) => setCoarse(next === true)}>
        Use 30-minute steps
      </CCheckbox>
      <CCheckbox checked={blockAfternoon} onValueChange={(next) => setBlockAfternoon(next === true)}>
        Disable 3 PM (15:00)
      </CCheckbox>
      <CCheckbox checked={accept} onValueChange={(next) => setAccept(next === true)}>
        Accept proposed updates
      </CCheckbox>
      <p>The panel validates the draft against the current rules. Changing a rule preserves the committed time.</p>
      <CTime {...rules} aria-label="Pickup time field" value={value} onValueChange={propose} editMode="direct" style={{ width: "100%", maxWidth: 360 }} />
      <CTimePicker
        {...rules}
        value={value ?? undefined}
        onValueChange={propose}
        renderActions={({ canConfirm, confirm }) => (
          <CButton size="xs" variant="text" disabled={!canConfirm} onClick={confirm}>Apply time</CButton>
        )}
      />
      <p>Committed time: <output>{String(value ?? "")}</output></p>
      <p role="status">Update proposals: {proposals}</p>
    </CSpace>
  );
}
