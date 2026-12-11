export default function SkeletonShapes() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        data-comparison-scene="title-and-rows"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>标题与段落</h4>
        <CSkeleton title rows={3} rowsWidth={["200px", "100px", "50px"]}>
          加载的数据
        </CSkeleton>
      </section>
      <section
        data-comparison-scene="avatar-and-card"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>头像与卡片</h4>
        <CSkeleton title avatar card rows={3}>
          加载的数据
        </CSkeleton>
      </section>
    </div>
  );
}
