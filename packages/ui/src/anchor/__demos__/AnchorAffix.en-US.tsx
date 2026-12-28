export default function AnchorAffix() {
  return (
    <CAffix offsetTop={80}>
      <CAnchor style={{ backgroundColor: "var(--c-sys-color-surface-page)" }}>
        <CAnchorLink href="#anchor-AnchorDemo">Basic</CAnchorLink>
        <CAnchorLink href="#anchor-AnchorIndicators">Show Rail</CAnchorLink>
        <CAnchorLink
          href="#anchor-AnchorAffix"
          sublist={
            <>
              <CAnchorLink href="#anchor-AnchorBoundary">Scroll Boundary</CAnchorLink>
              <CAnchorLink href="#anchor-AnchorHash">Hash mode</CAnchorLink>
            </>
          }
        >
          Affix
        </CAnchorLink>
      </CAnchor>
    </CAffix>
  );
}
