export default function StatisticAffixes() {
  return (
    <CSpace size="xl" wrap>
      <CStatistic
        title="Account Balance"
        value={125670}
        prefix="$"
        showGroupSeparator
      />
      <CStatistic
        title="Growth Rate"
        value={12.8}
        precision={1}
        suffix="%"
        valueStyle={{ color: "var(--c-sys-color-status-success)" }}
        prefix={
          <>
            <CIconArrowRise />
          </>
        }
      />
      <CStatistic
        title="Bounce Rate"
        value={3.2}
        precision={1}
        suffix="%"
        valueStyle={{ color: "var(--c-sys-color-status-danger)" }}
        prefix={
          <>
            <CIconArrowFall />
          </>
        }
      />
    </CSpace>
  );
}
