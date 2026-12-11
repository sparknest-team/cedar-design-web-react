export default function DividerCustom() {
  return (
    <CDivider type="dashed" description="Slot takes priority">
      <span style={{ paddingInline: 8 }}>Custom content</span>
    </CDivider>
  );
}
