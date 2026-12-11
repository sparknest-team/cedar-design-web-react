import { useState } from "react";
export default function SkeletonBasic() {
  const [loading, setLoading] = useState(true);
  return (
    <>
      <CSwitch
        aria-label="Loading"
        value={loading}
        onValueChange={(next) => setLoading(Boolean(next))}
      />
      <CSkeleton loading={loading}>Loaded data</CSkeleton>
    </>
  );
}
