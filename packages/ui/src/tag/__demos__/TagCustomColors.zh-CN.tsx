const colors = [
  "red",
  "orangered",
  "orange",
  "gold",
  "lime",
  "green",
  "cyan",
  "blue",
  "brand",
  "purple",
  "pinkpurple",
  "magenta",
  "gray",
];
const customColors = [
  "#f53f3f",
  "#7816ff",
  "#00b42a",
  "#00BEBE",
  "#ff7d00",
  "#eb0aa4",
  "#7bc616",
  "#86909c",
  "#b71de8",
  "#0fc6c2",
  "#ffb400",
  "#168cff",
  "#ff5722",
];

export default function TagCustomColors() {
  return (
    <>
      <CSpace wrap>
        {colors.map((color) => (
          <CTag key={color} color={color} closable>
            {color}
          </CTag>
        ))}
      </CSpace>
      <h3>Custom Color:</h3>
      <CSpace wrap>
        {customColors.map((color) => (
          <CTag key={color} color={color} closable>
            {color}
          </CTag>
        ))}
      </CSpace>
    </>
  );
}
