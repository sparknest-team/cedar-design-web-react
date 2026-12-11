import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function SharedContent() {
  const [custom, setCustom] = useState(true);
  return (
    <CConfigProvider locale={cedarZhCN}
      renderEmpty={custom ? ({ component }) => <p>暂无记录 · {component}</p> : undefined}
      loading={custom ? <span>◌</span> : undefined}>
      <CSpace direction="column" align="flex-start" size={12}>
        <CCheckbox checked={custom} onValueChange={next => setCustom(next === true)}>
          使用共享内容
        </CCheckbox>
        <CConfigProvider>
          <CSpace direction="column" align="flex-start" size={12}>
            <CEmpty />
            <CLoading tip="继承的加载图标" />
            <CEmpty description="此文件夹暂无记录" />
            <CLoading icon={<span>↻</span>} tip="局部加载图标" />
          </CSpace>
        </CConfigProvider>
      </CSpace>
    </CConfigProvider>
  );
}
