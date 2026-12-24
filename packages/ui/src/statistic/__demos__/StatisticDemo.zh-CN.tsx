export default function StatisticDemo() {
  return (
    <CSpace size="xl" wrap>
      <CStatistic title="下载量" value={125670} showGroupSeparator />
      <CStatistic
        title="评论数"
        extra="较昨日"
        value={40509}
        precision={2}
      />
      <CStatistic title="活跃用户" value="1.28k" />
    </CSpace>
  );
}
