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
        title="Proportional digits (the marker moves)"
        value={count}
        suffix="|"
        valueStyle={{ fontVariantNumeric: "proportional-nums" }}
      />
      <CStatistic
        title="Tabular digits (the marker stays still)"
        value={count}
        suffix="|"
        tabularNums
      />
    </CSpace>
  );
}
