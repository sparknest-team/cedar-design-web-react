import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CardFloatingLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [floating, setFloating] = useState(false);
  const [ripple, setRipple] = useState(true);
  const [animate, setAnimate] = useState(true);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
          <CButton size="sm" onClick={() => setFloating(value => !value)}>切换浮层</CButton>
          <CButton size="sm" onClick={() => setActive(value => !value)}>{active ? "暂时隐藏" : "恢复卡片"}</CButton>
          <CButton size="sm" onClick={() => setMounted(value => !value)}>{mounted ? "卸载卡片" : "重新挂载"}</CButton>
          <CCheckbox checked={ripple} onValueChange={checked => setRipple(checked === true)}>等待水波</CCheckbox>
          <CCheckbox checked={animate} onValueChange={checked => setAnimate(checked === true)}>启用动画</CCheckbox>
        </div>
        <div hidden={!active}>
          {mounted && <CCard title="浮层生命周期" floating={active && floating} onFloatingChange={setFloating}
            ripple={ripple} floatingDuration={animate ? 250 : 0}
            floatingContent={
              <CSpace wrap align="center" size={8}>
                <span>草稿备注</span>
                <CInput size="sm" aria-label="草稿备注" defaultValue="等待复核" style={{ width: 160 }} />
                <CButton size="sm" onClick={() => setActive(false)}>暂时隐藏</CButton>
                <CButton size="sm" onClick={() => setMounted(false)}>卸载卡片</CButton>
              </CSpace>
            }>
            打开浮层检查草稿和焦点。
          </CCard>}
        </div>
      </section>
    </CConfigProvider>
  );
}
