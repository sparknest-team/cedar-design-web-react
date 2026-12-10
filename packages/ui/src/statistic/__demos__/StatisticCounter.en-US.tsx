export default function StatisticCounter() {
  return (
    <CSpace size="xl" wrap>
      <CStatistic title="Active Users">
        <CCountTo from={0} to={125670} duration={2000} />
      </CStatistic>
      <CStatistic title="Conversion Rate" suffix="%">
        <CCountTo from={0} to={36.8} duration={2000} precision={1} />
      </CStatistic>
    </CSpace>
  );
}
