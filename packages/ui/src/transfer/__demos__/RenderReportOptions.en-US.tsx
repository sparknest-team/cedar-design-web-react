const data = Array.from({ length: 8 }, (_, index) => ({
  value: `option${index + 1}`,
  label: `Option ${index + 1}`,
}));

const value = [{ value: "option1" }, { value: "option3" }, { value: "option5" }];

export default function RenderReportOptions() {
  return (
    <CTransfer
      data={data}
      defaultValue={value}
      renderItem={({ label }) => (
        <>
          <CIconUp /> {label}
        </>
      )}
    />
  );
}
