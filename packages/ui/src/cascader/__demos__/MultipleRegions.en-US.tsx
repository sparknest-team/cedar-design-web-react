const options = [
  {
    value: "beijing",
    label: "Beijing",
    children: [
      {
        value: "chaoyang",
        label: "ChaoYang",
      },
      {
        value: "haidian",
        label: "Haidian",
        isLeaf: true,
      },
      {
        value: "dongcheng",
        label: "Dongcheng",
        isLeaf: true,
      },
      {
        value: "xicheng",
        label: "Xicheng",
      },
    ],
  },
  {
    value: "shanghai",
    label: "Shanghai",
    children: [
      {
        value: "huangpu",
        label: "Huangpu",
        isLeaf: true,
      },
    ],
  },
];

export default function MultipleRegions() {
  return (
    <CSpace direction="column" size="lg" style={{ width: 320 }}>
      <CCascader options={options} placeholder="Please select ..." multiple />
    </CSpace>
  );
}
