export default function SkeletonDemo() {
  return (
    <CSkeleton
      template={
        <CSpace block direction="column" size="lg">
          <CSkeleton.Line rows={3} widths={["100%", "100%", "60%"]} />
          <CSkeleton.Shape shape="circle" />
        </CSpace>
      }
    >
      Loaded data
    </CSkeleton>
  );
}
