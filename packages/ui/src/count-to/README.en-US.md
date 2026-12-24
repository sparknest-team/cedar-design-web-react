# CountTo

```tsx
import { useRef } from "react";
import { type CountToInstance } from "@cedar-design/ui-react/count-to";

export default function TicketCount() {
  const counter = useRef<CountToInstance>(null);
  return <section>
    <CCountTo ref={counter} from={10} to={80} duration={1200} autoStart={false}>
      {({value}) => <span>Tickets {value}</span>}
    </CCountTo>
    <CButton onClick={() => counter.current?.start()}>Start or resume</CButton>
    <CButton onClick={() => counter.current?.pause()}>Pause</CButton>
    <CButton onClick={() => counter.current?.reset()}>Reset</CButton>
  </section>;
}
```

A hidden React Activity pauses the animation. Calling `reset()` on a previously saved instance restores the starting value on reveal. Call `pause()` after the reset to keep that value until you explicitly call `start()`.

[API reference](API.en-US.md)
