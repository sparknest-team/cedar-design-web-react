export default function SkeletonShapes() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        data-comparison-scene="title-and-rows"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>title and rows</h4>
        <CSkeleton title rows={3} rowsWidth={["200px", "100px", "50px"]}>
          Loaded data
        </CSkeleton>
      </section>
      <section
        data-comparison-scene="avatar-and-card"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>avatar and card</h4>
        <CSkeleton title avatar card rows={3}>
          Loaded data
        </CSkeleton>
      </section>
    </div>
  );
}
