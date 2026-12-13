const variants = ["default", "outline", "tonal", "line"] as const;

export default function LoadingStates() {
  return <CSpace wrap>
    {variants.flatMap(variant => [
      <CSwitch key={variant + "-off"} variant={variant} loading aria-label={variant + " off"} />,
      <CSwitch key={variant + "-on"} variant={variant} defaultValue={true} loading aria-label={variant + " on"} />,
    ])}
  </CSpace>;
}
