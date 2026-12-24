export default function AnchorHash() {
  return (
    <CAnchor changeHash={false}>
      <CAnchorLink href="#anchor-AnchorDemo">Basic</CAnchorLink>
      <CAnchorLink href="#anchor-AnchorIndicators">Show Line</CAnchorLink>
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
  );
}
