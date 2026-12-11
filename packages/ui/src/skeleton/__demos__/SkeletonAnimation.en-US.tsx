import { useState } from "react";
export default function SkeletonAnimation() {
  const [animation, setAnimation] = useState(true);
  return (
    <>
      <CSwitch
        aria-label="Animation"
        value={animation}
        onValueChange={(next) => setAnimation(Boolean(next))}
      />
      <CSkeleton title avatar animation={animation}>
        Loaded data
      </CSkeleton>
    </>
  );
}
