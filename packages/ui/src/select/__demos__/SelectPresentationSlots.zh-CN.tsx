import { useState } from "react";
const options = [
  { value: "dev", label: "研发" },
  { value: "design", label: "设计" },
  { value: "ops", label: "运营", disabled: true },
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
          自定义已选区
        </CCheckbox>
        <CCheckbox
          checked={triggerSlot}
          onValueChange={(next) => setTriggerSlot(next === true)}
        >
          自定义触发器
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
        placeholder="复杂插槽审查"
        style={{ width: "320px" }}
        aria-label="复杂插槽审查"
        prefix={<CTag>前缀</CTag>}
        suffix={<CTag>后缀</CTag>}
        header={<CTag>菜单页头</CTag>}
        footer={<CTag>菜单页脚</CTag>}
        renderOption={(data) => <CTag>选项：{data.label}</CTag>}
        renderLabel={(data) => <CTag>已选：{data.label}</CTag>}
        renderClearIcon={({ buttonProps }) => (
          <CButton
            {...buttonProps}
            size="xs"
            onClick={(event) => {
              setClears((count) => count + 1);
              buttonProps.onClick?.(event);
            }}
          >
            插槽清空
          </CButton>
        )}
        renderArrowIcon={() => <CTag>展开</CTag>}
        renderSearchIcon={() => <CTag>搜索</CTag>}
        loadingIcon={<CTag>加载</CTag>}
        renderEmpty={() => <CTag>无匹配选项</CTag>}
        renderRead={({ text }) => <CTag>阅读：{text}</CTag>}
        renderSelected={
          selectedSlot
            ? () => <CTag>已选区域：{value.join(" / ")}</CTag>
            : undefined
        }
        renderTrigger={
          triggerSlot
            ? ({ buttonProps }) => (
                <CButton {...buttonProps}>插槽打开选择器</CButton>
              )
            : undefined
        }
      />
      <p role="status">
        当前值：{JSON.stringify(value)}；插槽清空：{clears}
      </p>
    </CSpace>
  );
}
