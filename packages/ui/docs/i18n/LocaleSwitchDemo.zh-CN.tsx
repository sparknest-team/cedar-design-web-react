import { useState } from "react";
import { cedarEnUS, cedarZhCN } from "@cedar-design/ui-react/locale";

export default function LocaleSwitchDemo() {
  const [english, setEnglish] = useState(false);

  return (
    <section>
      <button type="button" aria-pressed={english} onClick={() => setEnglish(value => !value)}>
        为提示使用英文
      </button>
      <CConfigProvider locale={english ? cedarEnUS : cedarZhCN}>
        <CAlert closable status="success">配送偏好已保存。</CAlert>
      </CConfigProvider>
    </section>
  );
}
