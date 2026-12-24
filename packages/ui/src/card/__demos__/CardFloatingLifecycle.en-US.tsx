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
        <CButton onClick={() => setFloating(value => !value)}>Float</CButton>
        <CButton onClick={() => setActive(value => !value)}>Activate</CButton>
        <CButton onClick={() => setMounted(value => !value)}>Mount</CButton>
        <CButton onClick={() => setRipple(value => !value)}>Ripple wait</CButton>
        <CButton onClick={() => setDuration(value => (value ? 0 : 250))}>Duration</CButton>
      </CSpace>
      <p>
        Toggle floating rapidly, suspend during 500ms ripple wait or layout settlement, then activate. Old tasks must
        not reset a newer phase.
      </p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <CCard
            floating={active && floating}
            onFloatingChange={setFloating}
            ripple={ripple}
            floatingDuration={duration}
            title="Floating lifecycle"
            floatingContent={
              <CSpace wrap size={8}>
                <CButton
                  onClick={event => {
                    event.stopPropagation();
                    setFloating(false);
                  }}
                >
                  Collapse
                </CButton>
                <CButton
                  onClick={event => {
                    event.stopPropagation();
                    setActive(false);
                  }}
                >
                  Deactivate
                </CButton>
                <CButton
                  onClick={event => {
                    event.stopPropagation();
                    setMounted(false);
                  }}
                >
                  Unmount
                </CButton>
              </CSpace>
            }
          >
            Card content
          </CCard>
        </Activity>
      )}
    </div>
  );
}
