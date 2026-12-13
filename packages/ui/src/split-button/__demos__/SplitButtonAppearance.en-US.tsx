import { useState } from "react";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function SplitButtonAppearance() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace align="center" size={12}>
        <span>Button size</span>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Button size"
          value={size}
          options={[...sizes]}
          onValueChange={next => {
            const selected = sizes.find(item => item === next);
            if (selected) setSize(selected);
          }}
        />
      </CSpace>
      <CSpace wrap align="center" size={12}>
        <CSplitButton size={size} status="primary" triggerButtonProps={{ "aria-label": "Primary action menu" }}
          content={<CMenuOption value="copy">Save a copy</CMenuOption>}>Primary</CSplitButton>
        <CSplitButton size={size} status="warning" variant="outline"
          triggerButtonProps={{ "aria-label": "Warning action menu" }}
          content={<CMenuOption value="review">Review warning</CMenuOption>}>Warning</CSplitButton>
      </CSpace>
    </CSpace>
  );
}
