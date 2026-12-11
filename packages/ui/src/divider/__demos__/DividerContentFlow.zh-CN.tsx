export default function DividerContentFlow() {
  return (
    <section>
      <h4>1px：最小显式线宽</h4>
      <div style={{ maxWidth: 280 }}>
        <CDivider
          data-min-line
          thickness={1}
          spacing={0}
          description="内容仍正常占位"
        />
        <p style={{ margin: 0 }}>后续正文</p>
      </div>
      <h4>4px：多行文字</h4>
      <div style={{ maxWidth: 280 }}>
        <CDivider
          data-multiline
          thickness={4}
          spacing={0}
          description="分区标题支持换行，并为后续内容保留完整空间"
        />
        <p style={{ margin: 0 }}>后续正文</p>
      </div>
      <h4>默认插槽</h4>
      <div style={{ maxWidth: 280 }}>
        <CDivider data-custom-content spacing={0}>
          <span style={{ padding: "12px 0" }}>
            第一行
            <br />
            第二行
          </span>
        </CDivider>
        <p style={{ margin: 0 }}>后续正文</p>
      </div>
      <p>thickness ≥ 1；hairline 优先，使用主题线宽的一半。</p>
    </section>
  );
}
