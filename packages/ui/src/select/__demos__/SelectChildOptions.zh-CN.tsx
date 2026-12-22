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
        }}>多选</CCheckbox>
        <CCheckbox checked={filterable} onValueChange={next => setFilterable(next === true)}>允许搜索</CCheckbox>
        <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>禁用研发选项</CCheckbox>
        <CButton onClick={() => setValue(multiple ? [] : undefined)}>清空选择</CButton>
      </CSpace>
      <CSelect
        aria-label="子组件选项审查"
        placeholder="子组件选项审查"
        style={{ width: 280 }}
        multiple={multiple}
        filterable={filterable}
        clearable
        value={value}
        onValueChange={setValue}
      >
        <CSelect.OptGroup label="研发组" renderLabel={() => <CTag>研发组插槽</CTag>}>
          <CSelect.Option
            value="dev"
            label="研发"
            disabled={disabled}
            tagProps={{ size: "sm" }}
            index={0}
            icon={<CTag>图标</CTag>}
            suffix={<CTag>后缀</CTag>}
          >
            {({ selected }) => <CTag>{selected ? "已选研发" : "选择研发"}</CTag>}
          </CSelect.Option>
        </CSelect.OptGroup>
      </CSelect>
      <p role="status">当前值：{JSON.stringify(value)}</p>
    </CSpace>
  );
}
