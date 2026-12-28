export default function StatisticAffixes() {
  return (
    <CSpace size="xl" wrap>
      <CStatistic
        title="账户余额"
        value={125670}
        prefix="$"
        showGroupSeparator
      />
      <CStatistic
        title="增长率"
        value={12.8}
        precision={1}
        suffix="%"
        valueStyle={{ color: "var(--c-sys-color-status-success)" }}
        prefix={<CIconArrowRise />}
      />
      <CStatistic
        title="跳出率"
        value={3.2}
        precision={1}
        suffix="%"
        valueStyle={{ color: "var(--c-sys-color-status-danger)" }}
        prefix={<CIconArrowFall />}
      />
    </CSpace>
  );
}
