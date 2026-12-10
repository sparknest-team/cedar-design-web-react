import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CustomButtons() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <CPagination total={300} defaultValue={10} bufferSize={0} responsive={false}
          pageItemStyle={{ borderRadius: 8 }} activePageItemStyle={{ fontWeight: 700 }}
          renderPageItem={({ page }) => page}
          renderPageItemStep={({ type }) => type === "previous" ? "上一页" : "下一页"}
          renderPageItemEllipsis={() => "✦"} />
      </div>
    </CConfigProvider>
  );
}
