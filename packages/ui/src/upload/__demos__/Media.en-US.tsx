const map =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e1f3ec"/><path d="M10 65h45V20h50" stroke="#266050" stroke-width="5" fill="none"/></svg>',
  );

const sampleItems = [
  { uid: "example", name: "Route map.svg", type: "image/svg+xml", url: map, status: "success" as const, percent: 100 },
];

export default function Media() {
  return (
    <CUpload
      aria-label="Images and videos"
      defaultValue={sampleItems}
      accept="image/*,video/*"
      multiple
      listType="picture-card"
      autoUpload={false}
    />
  );
}
