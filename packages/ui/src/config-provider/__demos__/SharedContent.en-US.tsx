import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function SharedContent() {
  const [custom, setCustom] = useState(true);
  return (
    <CConfigProvider locale={cedarEnUS}
      renderEmpty={custom ? ({ component }) => <p>No records · {component}</p> : undefined}
      loading={custom ? <span>◌</span> : undefined}>
      <CSpace direction="column" align="flex-start" size={12}>
        <CCheckbox checked={custom} onValueChange={next => setCustom(next === true)}>
          Use shared content
        </CCheckbox>
        <CConfigProvider>
          <CSpace direction="column" align="flex-start" size={12}>
            <CEmpty />
            <CLoading tip="Inherited loading indicator" />
            <CEmpty description="No records in this folder" />
            <CLoading icon={<span>↻</span>} tip="Local loading indicator" />
          </CSpace>
        </CConfigProvider>
      </CSpace>
    </CConfigProvider>
  );
}
