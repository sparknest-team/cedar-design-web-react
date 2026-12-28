export default function StatisticExtra() {
  return (
    <CSpace size="xl" wrap>
      <CStatistic
        title="营收"
        value={9280}
        prefix="$"
        showGroupSeparator
        extra="较昨日 +12.8%"
      />
      <CStatistic
        title="新增用户"
        value={1280}
        showGroupSeparator
        extra={
          <span style={{ color: "var(--c-sys-color-status-success)" }}>
            较上周 +8.4%
          </span>
        }
      />
    </CSpace>
  );
}
