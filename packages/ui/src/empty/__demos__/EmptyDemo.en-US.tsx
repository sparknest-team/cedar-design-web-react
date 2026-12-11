import { useState } from "react";
export default function EmptyDemo() {
  const [attempts, setAttempts] = useState(0);
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        data-comparison-scene="extra"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>extra</h4>
        <CEmpty
          description={
            attempts
              ? "No data. Local refresh completed."
              : "No data, please reload"
          }
          extra={
            <>
              <CButton
                status="primary"
                onClick={() => setAttempts((count) => count + 1)}
              >
                Reload
              </CButton>
              <p aria-live="polite">Local refresh attempts: {attempts}</p>
            </>
          }
        />
      </section>
      <section
        data-comparison-scene="user-define"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>user define</h4>
        <CSpace direction="column">
          <CEmpty image={<CIconExclamationCircleFill aria-hidden="true" />}>
            No data, please reload!!
          </CEmpty>
          <CEmpty
            imageUrl="https://cedar.show/vue/cat.jpg"
            alt="Empty state image"
            description="Custom image and text"
          />
        </CSpace>
      </section>
    </div>
  );
}
