import { useEffect, useState } from "react";
const values = [1111, 8888, 1010, 9090];
export default function StatisticTabular() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % values.length),
      800,
    );
    return () => window.clearInterval(timer);
  }, []);
  const count = values[index];
  return (
    <CSpace size="xl" wrap>
      <CStatistic
        title="比例数字（右侧标记会跳动）"
        value={count}
        suffix="|"
        valueStyle={{ fontVariantNumeric: "proportional-nums" }}
      />
      <CStatistic
        title="等宽数字（右侧标记保持稳定）"
        value={count}
        suffix="|"
        tabularNums
      />
    </CSpace>
  );
}
