export default function CountdownStatistic() {
  return (
    <CSpace size="xl" wrap>
      <CStatistic title="倒计时" style={{ minWidth: 74 }}>
        <CCountdown time={2 * 60 * 60 * 1000} />
      </CStatistic>
      <CStatistic title="活动倒计时">
        <CCountdown time={4 * 24 * 60 * 60 * 1000} format="DD 天 HH 时 mm 分 ss 秒" />
      </CStatistic>
    </CSpace>
  );
}
