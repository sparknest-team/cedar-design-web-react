export default function StatisticTimer() {
  return (
    <CSpace size="xl" wrap>
      <CStatistic title="Countdown">
        <CCountdown time={2 * 60 * 60 * 1000} />
      </CStatistic>
      <CStatistic title="Campaign">
        <CCountdown
          time={4 * 24 * 60 * 60 * 1000}
          format="DD 天 HH 时 mm 分 ss 秒"
        />
      </CStatistic>
    </CSpace>
  );
}
