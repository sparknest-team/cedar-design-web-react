export default function SplitButtonVariants() {
  const variants = [
    { variant: "default", label: "Default" },
    { variant: "standard", label: "Standard" },
    { variant: "tonal", label: "Tonal" },
    { variant: "outline", label: "Outline" },
    { variant: "text", label: "Text" },
  ] as const;
  return (
    <CSpace wrap size={12}>
      {variants.map(({ variant, label }) => (
        <CSplitButton key={variant} variant={variant}
          triggerButtonProps={{ "aria-label": `${label} more actions` }}
          content={<CMenuOption value="copy">Save a copy</CMenuOption>}>{label}</CSplitButton>
      ))}
    </CSpace>
  );
}
