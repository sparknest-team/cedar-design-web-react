export default function ProgressBasicLine() {
  return (
    <>
      <CProgress percent={20} style={{ width: "50%" }} />
      <br />
      <br />
      <CProgress
        percent={30}
        style={{ width: "50%" }}
        text={({ percent }) => <>Progress {percent}%</>}
      />
    </>
  );
}
