export default function CountToCustom() {
  return (
    <CCountTo to={123456}>
      {({ value }) => value.toLocaleString("en-US")}
    </CCountTo>
  );
}
