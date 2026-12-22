import { useState } from "react";
import { cedarEnUS, cedarZhCN } from "@cedar-design/ui-react/locale";

export default function LocaleSwitchDemo() {
  const [english, setEnglish] = useState(false);

  return (
    <CSpace direction="column" block>
      <CButton variant="outline" aria-pressed={english} onClick={() => setEnglish(value => !value)}>
        为提示使用英文
      </CButton>
      <CConfigProvider locale={english ? cedarEnUS : cedarZhCN}>
        <CAlert closable status="success">配送偏好已保存。</CAlert>
      </CConfigProvider>
    </CSpace>
  );
}
