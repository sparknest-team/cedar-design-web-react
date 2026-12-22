import { useState } from "react";
import { cedarEnUS, cedarZhCN } from "@cedar-design/ui-react/locale";

export default function LocaleSwitchDemo() {
  const [english, setEnglish] = useState(true);

  return (
    <CSpace direction="column" block>
      <CButton variant="outline" aria-pressed={english} onClick={() => setEnglish(value => !value)}>
        Use English for the alert
      </CButton>
      <CConfigProvider locale={english ? cedarEnUS : cedarZhCN}>
        <CAlert closable status="success">Delivery preferences saved.</CAlert>
      </CConfigProvider>
    </CSpace>
  );
}
