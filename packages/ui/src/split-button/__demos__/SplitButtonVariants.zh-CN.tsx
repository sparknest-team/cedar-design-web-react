export default function SplitButtonVariants() {
  const variants = [
    { variant: "default", label: "默认" },
    { variant: "standard", label: "标准" },
    { variant: "tonal", label: "色调" },
    { variant: "outline", label: "轮廓" },
    { variant: "text", label: "文本" },
  ] as const;
  return (
    <CSpace wrap size={12}>
      {variants.map(({ variant, label }) => (
        <CSplitButton key={variant} variant={variant}
          triggerButtonProps={{ "aria-label": `${label} 的更多操作` }}
          content={<CMenuOption value="copy">另存副本</CMenuOption>}>{label}</CSplitButton>
      ))}
    </CSpace>
  );
}
