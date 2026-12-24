export default function RateCharacters() {
  return (
    <CRate
      defaultValue={2}
      character={({ index }) => (index < 3 ? <CIconCheck /> : <CIconClose />)}
    />
  );
}
