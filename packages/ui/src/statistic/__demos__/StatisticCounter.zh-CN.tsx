export default function StatisticCounter() {
  return (
    <CSpace size="xl" wrap>
      <CStatistic title="活跃用户">
        <CCountTo from={0} to={125670} duration={2000} />
      </CStatistic>
      <CStatistic title="转化率" suffix="%">
        <CCountTo from={0} to={36.8} duration={2000} precision={1} />
      </CStatistic>
    </CSpace>
  );
}
