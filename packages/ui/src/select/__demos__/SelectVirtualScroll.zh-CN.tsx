const options = Array.from({ length: 1000 }, (_, index) => `Option ${index}`);

export default function SelectVirtualScroll() {
  return (
    <CSelect
      aria-label="虚拟列表"
      placeholder="Please select ..."
      style={{ width: 320 }}
      options={options}
      virtualListProps={{ height: 200 }}
    />
  );
}
