# 倒计时

```tsx
import { useRef, useState } from "react";
import { type CountdownInstance } from "@cedar-design/ui-react/countdown";

export default function RoundTimer() {
  const timer = useRef<CountdownInstance>(null);
  const [finished, setFinished] = useState(false);
  return <section>
    <CCountdown time={3000} format="ss.SSS" autoStart={false} ref={timer} onEnd={() => setFinished(true)}/>
    <CButton onClick={() => timer.current?.start()}>开始或继续</CButton>
    <CButton onClick={() => timer.current?.pause()}>暂停</CButton>
    <CButton onClick={() => { setFinished(false); timer.current?.reset(); }}>重置</CButton>
    <span role="status">{finished ? "时间到" : ""}</span>
  </section>;
}
```

React Activity 隐藏时会暂停倒计时。如果已保存隐藏前的组件实例，可以调用它的 `reset()`，再次显示时会恢复完整时长。启用 `autoStart` 后，新一轮从再次显示时开始；若希望保持暂停，可在 `reset()` 后调用 `pause()`。

[API 参考](API.zh-CN.md)
