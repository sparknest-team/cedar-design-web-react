import { useState } from "react";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function SplitButtonAppearance() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace align="center" size={12}>
        <span>按钮尺寸</span>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="按钮尺寸"
          value={size}
          options={[...sizes]}
          onValueChange={next => {
            const selected = sizes.find(item => item === next);
            if (selected) setSize(selected);
          }}
        />
      </CSpace>
      <CSpace wrap align="center" size={12}>
        <CSplitButton size={size} status="primary" triggerButtonProps={{ "aria-label": "主要操作菜单" }}
          content={<CMenuOption value="copy">另存副本</CMenuOption>}>主要</CSplitButton>
        <CSplitButton size={size} status="warning" variant="outline"
          triggerButtonProps={{ "aria-label": "警告操作菜单" }}
          content={<CMenuOption value="review">查看警告</CMenuOption>}>警告</CSplitButton>
      </CSpace>
    </CSpace>
  );
}
