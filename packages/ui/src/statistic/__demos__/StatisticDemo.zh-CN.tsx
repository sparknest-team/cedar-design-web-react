export default function StatisticDemo() {
  return (
    <CSpace size="xl" wrap>
      <CStatistic title="Downloads" value={125670} showGroupSeparator />
      <CStatistic
        title="Comments"
        extra="Compared to yesterday"
        value={40509}
        precision={2}
      />
      <CStatistic title="Active Users" value="1.28k" />
    </CSpace>
  );
}
