import { useState } from "react";
export default function EmptyDemo() {
  const [attempts, setAttempts] = useState(0);
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        data-comparison-scene="extra"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>操作按钮</h4>
        <CEmpty
          description={
            attempts
              ? "暂无数据，已完成本地刷新。"
              : "暂无数据，请重新加载"
          }
          extra={
            <>
              <CButton
                status="primary"
                onClick={() => setAttempts((count) => count + 1)}
              >
                重新加载
              </CButton>
              <p aria-live="polite">本地刷新次数：{attempts}</p>
            </>
          }
        />
      </section>
      <section
        data-comparison-scene="user-define"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>自定义图片和文案</h4>
        <CSpace direction="column">
          <CEmpty image={<CIconExclamationCircleFill aria-hidden="true" />}>
            暂无数据，请重新加载！
          </CEmpty>
          <CEmpty
            imageUrl="https://cedar.show/vue/cat.jpg"
            alt="空状态图片"
            description="自定义图片和文案"
          />
        </CSpace>
      </section>
    </div>
  );
}
