const variants = ["default", "outline", "tonal", "line"] as const;

export default function CustomIcon() {
  return <CSpace wrap>
    {variants.map(variant => <CSwitch key={variant} variant={variant} aria-label={variant}
      checkedIcon="✓" uncheckedIcon="×" />)}
  </CSpace>;
}
