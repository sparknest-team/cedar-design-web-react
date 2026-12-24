import { Activity, useState } from "react";

export default function CardFloatingLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [floating, setFloating] = useState(false);
  const [ripple, setRipple] = useState(true);
  const [duration, setDuration] = useState(250);

  return (
    <div>
      <CSpace wrap size={8}>
        <CButton onClick={() => setFloating(value => !value)}>浮起与回落</CButton>
        <CButton onClick={() => setActive(value => !value)}>停用与激活</CButton>
        <CButton onClick={() => setMounted(value => !value)}>卸载与挂载</CButton>
        <CButton onClick={() => setRipple(value => !value)}>涟漪等待</CButton>
        <CButton onClick={() => setDuration(value => (value ? 0 : 250))}>零与默认时长</CButton>
      </CSpace>
      <p>
        快速切换浮起状态，或在 500ms 涟漪等待与布局稳定期间停用再重新激活；旧任务不会重置新阶段。
      </p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <CCard
            floating={active && floating}
            onFloatingChange={setFloating}
            ripple={ripple}
            floatingDuration={duration}
            title="浮起生命周期"
            floatingContent={
              <CSpace wrap size={8}>
                <CButton
                  onClick={event => {
                    event.stopPropagation();
                    setFloating(false);
                  }}
                >
                  回落
                </CButton>
                <CButton
                  onClick={event => {
                    event.stopPropagation();
                    setActive(false);
                  }}
                >
                  停用
                </CButton>
                <CButton
                  onClick={event => {
                    event.stopPropagation();
                    setMounted(false);
                  }}
                >
                  卸载
                </CButton>
              </CSpace>
            }
          >
            卡片内容
          </CCard>
        </Activity>
      )}
    </div>
  );
}
