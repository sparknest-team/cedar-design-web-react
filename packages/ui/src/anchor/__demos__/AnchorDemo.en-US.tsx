export default function AnchorDemo() {
  return (
    <CAnchor showBackground={false}>
      <CAnchorLink href="#anchor-AnchorDemo">Basic usage</CAnchorLink>
      <CAnchorLink href="#anchor-AnchorAffix">Affix</CAnchorLink>
      <CAnchorLink
        href="#anchor-chapter-3"
        sublist={
          <>
            <CAnchorLink href="#anchor-AnchorIndicators">Show line</CAnchorLink>
            <CAnchorLink href="#anchor-AnchorHash">Update the URL hash</CAnchorLink>
          </>
        }
      >
        Content and presentation
      </CAnchorLink>
      <CAnchorLink href="#anchor-AnchorBoundary">Scroll boundary</CAnchorLink>
    </CAnchor>
  );
}
