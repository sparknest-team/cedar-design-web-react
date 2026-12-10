import { useState } from "react";

export default function SplitButtonDisabledActions() {
  const [actionDisabled, setActionDisabled] = useState(false);
  const [menuDisabled, setMenuDisabled] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [result, setResult] = useState("");
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace wrap align="center" size={12}>
        <CCheckbox checked={actionDisabled} onValueChange={next => setActionDisabled(next === true)}>禁用主操作</CCheckbox>
        <CCheckbox checked={menuDisabled} onValueChange={next => setMenuDisabled(next === true)}>禁用菜单</CCheckbox>
        <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>禁用整组</CCheckbox>
      </CSpace>
      <CSpace align="center" size={12}>
        <CSplitButton disabled={disabled} buttonProps={{ disabled: actionDisabled }}
          triggerButtonProps={{ disabled: menuDisabled, "aria-label": "更多保存操作" }}
          content={<CMenuOption value="copy">另存副本</CMenuOption>}
          onClick={() => setResult("已保存")}
          onSelect={() => setResult("已另存")}>
          保存
        </CSplitButton>
        <output aria-live="polite">{result}</output>
      </CSpace>
    </CSpace>
  );
}
