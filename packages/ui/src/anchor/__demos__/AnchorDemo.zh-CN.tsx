export default function AnchorDemo() {
  return (
    <CAnchor showBackground={false}>
      <CAnchorLink href="#anchor-AnchorDemo">基础用法</CAnchorLink>
      <CAnchorLink href="#anchor-AnchorIndicators">无轴线模式</CAnchorLink>
      <CAnchorLink
        href="#anchor-AnchorAffix"
        sublist={
          <>
            <CAnchorLink
              href="#anchor-AnchorBoundary"
              sublist={
                <>
                  <CAnchorLink href="#anchor-AnchorBoundary-1">滚动边界 1</CAnchorLink>
                  <CAnchorLink href="#anchor-AnchorHash-1">哈希模式 1</CAnchorLink>
                </>
              }
            >
              滚动边界
            </CAnchorLink>
            <CAnchorLink href="#anchor-AnchorHash">是否改变 hash</CAnchorLink>
          </>
        }
      >
        固钉位置
      </CAnchorLink>
    </CAnchor>
  );
}
