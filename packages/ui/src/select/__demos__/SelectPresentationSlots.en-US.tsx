import { useState } from "react";
const options = [
  { value: "dev", label: "Engineering" },
  { value: "design", label: "Design" },
  { value: "ops", label: "Operations", disabled: true },
];
export default function SelectPresentationSlots() {
  const [value, setValue] = useState<string[]>(["dev"]);
  const [selectedSlot, setSelectedSlot] = useState(false);
  const [triggerSlot, setTriggerSlot] = useState(false);
  const [clears, setClears] = useState(0);
  return (
    <CSpace direction="column">
      <CSpace>
        <CCheckbox
          checked={selectedSlot}
          onValueChange={(next) => setSelectedSlot(next === true)}
        >
          Custom selection display
        </CCheckbox>
        <CCheckbox
          checked={triggerSlot}
          onValueChange={(next) => setTriggerSlot(next === true)}
        >
          Custom trigger
        </CCheckbox>
      </CSpace>
      <CSelect
        value={value}
        onValueChange={(next) =>
          setValue(Array.isArray(next) ? next.map(String) : [])
        }
        options={options}
        multiple
        filterable
        clearable
        placeholder="Complex slot example"
        style={{ width: "320px" }}
        aria-label="Complex slot example"
        prefix={<CTag>Prefix</CTag>}
        suffix={<CTag>Suffix</CTag>}
        header={<CTag>Menu header</CTag>}
        footer={<CTag>Menu footer</CTag>}
        renderOption={(data) => <CTag>Item: {data.label}</CTag>}
        renderLabel={(data) => <CTag>Selected: {data.label}</CTag>}
        renderClearIcon={({ buttonProps }) => (
          <CButton
            {...buttonProps}
            size="xs"
            onClick={(event) => {
              setClears((count) => count + 1);
              buttonProps.onClick?.(event);
            }}
          >
            Clear via slot
          </CButton>
        )}
        renderArrowIcon={() => <CTag>Expand</CTag>}
        renderSearchIcon={() => <CTag>Search</CTag>}
        loadingIcon={<CTag>Load</CTag>}
        renderEmpty={() => <CTag>No matching options</CTag>}
        renderRead={({ text }) => <CTag>Read: {text}</CTag>}
        renderSelected={
          selectedSlot
            ? () => <CTag>Selected region: {value.join(" / ")}</CTag>
            : undefined
        }
        renderTrigger={
          triggerSlot
            ? ({ buttonProps }) => (
                <CButton {...buttonProps}>Open picker via slot</CButton>
              )
            : undefined
        }
      />
      <p role="status">
        Current value: {JSON.stringify(value)}; Clear via slot: {clears}
      </p>
    </CSpace>
  );
}
