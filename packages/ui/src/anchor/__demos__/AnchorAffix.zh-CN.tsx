export default function AnchorAffix() {
  return (
    <CAffix offsetTop={80}>
      <CAnchor style={{ backgroundColor: "var(--c-sys-color-surface-page)" }}>
        <CAnchorLink href="#anchor-AnchorDemo">基础用法</CAnchorLink>
        <CAnchorLink href="#anchor-AnchorIndicators">无轴线模式</CAnchorLink>
        <CAnchorLink
          href="#anchor-AnchorAffix"
          sublist={
            <>
              <CAnchorLink href="#anchor-AnchorBoundary">滚动边界</CAnchorLink>
              <CAnchorLink href="#anchor-AnchorHash">哈希模式</CAnchorLink>
            </>
          }
        >
          固钉位置
        </CAnchorLink>
      </CAnchor>
    </CAffix>
  );
}
