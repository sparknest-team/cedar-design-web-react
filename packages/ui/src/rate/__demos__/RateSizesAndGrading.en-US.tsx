export default function RateSizesAndGrading() {
  return (
    <CSpace direction="column">
      <CRate defaultValue={3} size={20} aria-label="20 pixel rating" />
      <CRate
        defaultValue={3.5}
        size="2rem"
        gap="0.5rem"
        allowHalf
        aria-label="Custom size rating"
      />
      <CRate defaultValue={4} grading aria-label="Grading" />
      <CRate
        defaultValue={3}
        aria-label="Custom characters"
        character={({ value, active }) => (
          <span>
            {active ? "♥" : "♡"}
            {value}
          </span>
        )}
      />
    </CSpace>
  );
}
