export default function MapAuth() {
  return (
    <CAlert status="info" title="Map SDK integration">
      This local example needs no sign-in, token, or external images. In production, connect your map SDK adapter,
      configure services and authorized domains, and then verify search, selection, and geolocation. The fallback view
      does not indicate that an SDK has been connected.
    </CAlert>
  );
}
