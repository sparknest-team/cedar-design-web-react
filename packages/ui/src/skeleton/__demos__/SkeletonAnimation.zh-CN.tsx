import { useState } from "react";
export default function SkeletonAnimation() {
  const [animation, setAnimation] = useState(true);
  return (
    <>
      <CSwitch
        aria-label="骨架屏动画"
        value={animation}
        onValueChange={(next) => setAnimation(Boolean(next))}
      />
      <CSkeleton title avatar animation={animation}>
        加载的数据
      </CSkeleton>
    </>
  );
}
