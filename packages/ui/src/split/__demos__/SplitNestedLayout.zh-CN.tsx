export default function SplitNestedLayout() {
  return (
    <div>
      <CSplit
        style={{ height: 200, width: "100%", minWidth: 0, border: "1px solid var(--c-sys-color-border-default)" }}
        first={<CTypography.Paragraph>左侧</CTypography.Paragraph>}
        second={
          <div>
            <CSplit
              orientation="vertical"
              style={{ height: 200 }}
              first={<CTypography.Paragraph>上方</CTypography.Paragraph>}
              second={<CTypography.Paragraph>下方</CTypography.Paragraph>}
            />
          </div>
        }
      />
    </div>
  );
}
