export default function StatisticExtra() {
  return (
    <CSpace size="xl" wrap>
      <CStatistic
        title="Revenue"
        value={9280}
        prefix="$"
        showGroupSeparator
        extra="Compared to yesterday +12.8%"
      />
      <CStatistic
        title="New Users"
        value={1280}
        showGroupSeparator
        extra={
          <>
            <span style={{ color: "var(--c-sys-color-status-success)" }}>
              Compared with last week +8.4%
            </span>
          </>
        }
      />
    </CSpace>
  );
}
