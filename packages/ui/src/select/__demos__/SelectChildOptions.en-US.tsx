import { useState } from "react";

type DemoSelectValue = string | number | boolean | Record<string, unknown> | (string | number | boolean | Record<string, unknown>)[] | null | undefined;

export default function SelectChildOptions() {
  const [multiple, setMultiple] = useState(true);
  const [filterable, setFilterable] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [value, setValue] = useState<DemoSelectValue>([]);

  return (
    <CSpace direction="column">
      <CSpace>
        <CCheckbox checked={multiple} onValueChange={next => {
          setMultiple(next === true);
          setValue(next === true ? [] : undefined);
        }}>Multiple selection</CCheckbox>
        <CCheckbox checked={filterable} onValueChange={next => setFilterable(next === true)}>Allow search</CCheckbox>
        <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>Disable engineering option</CCheckbox>
        <CButton onClick={() => setValue(multiple ? [] : undefined)}>Clear selection</CButton>
      </CSpace>
      <CSelect
        aria-label="Child component options"
        placeholder="Child component options"
        style={{ width: 280 }}
        multiple={multiple}
        filterable={filterable}
        clearable
        value={value}
        onValueChange={setValue}
      >
        <CSelect.OptGroup label="Engineering group" renderLabel={() => <CTag>Engineering group slot</CTag>}>
          <CSelect.Option
            value="dev"
            label="Engineering"
            disabled={disabled}
            tagProps={{ size: "sm" }}
            index={0}
            icon={<CTag>Icon</CTag>}
            suffix={<CTag>Suffix</CTag>}
          >
            {({ selected }) => <CTag>{selected ? "Engineering selected" : "Select Engineering"}</CTag>}
          </CSelect.Option>
        </CSelect.OptGroup>
      </CSelect>
      <p role="status">Current value: {JSON.stringify(value)}</p>
    </CSpace>
  );
}
