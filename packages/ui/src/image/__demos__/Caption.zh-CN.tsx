export default function Caption() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="caption"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>标题与描述</h4>
        <CSpace size={24} wrap>
          <CImage
            width="200"
            src="https://cedar.show/vue/cat.jpg"
            title="一只猫"
            description="页脚在图片内侧"
            alt="猫"
          />
          <CImage
            width="200"
            src="https://cedar.show/vue/cat2.jpg"
            title="一只猫"
            description="页脚在图片外侧"
            footerPosition="outer"
            alt="猫"
          />
        </CSpace>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="extra"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>底部额外内容</h4>
        <CSpace size={24} wrap>
          <CImage
            width="200"
            src="https://cedar.show/vue/cat.jpg"
            title="一只猫"
            description="内侧额外内容"
            alt="猫"
            extra={
              <span
                style={{
                  padding: "2px 8px",
                  color: "#fff",
                  fontSize: 12,
                  background: "rgb(0 0 0 / 45%)",
                  borderRadius: 10,
                }}
              >
                Extra
              </span>
            }
          />
          <CImage
            width="200"
            src="https://cedar.show/vue/cat.jpg"
            title="一只猫"
            description="外侧额外内容"
            footerPosition="outer"
            alt="猫"
            extra={
              <span
                style={{
                  padding: "2px 8px",
                  color: "currentColor",
                  fontSize: 12,
                  background: "var(--c-sys-color-fill-subtle)",
                  borderRadius: 10,
                }}
              >
                Extra
              </span>
            }
          />
        </CSpace>
      </section>
    </div>
  );
}
