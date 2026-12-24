const options = [
  {
    value: "beijing",
    label: "Beijing",
    children: [
      {
        value: "chaoyang",
        label: "ChaoYang",
        children: [
          {
            value: "datunli",
            label: "Datunli",
          },
        ],
      },
      {
        value: "haidian",
        label: "Haidian",
      },
      {
        value: "dongcheng",
        label: "Dongcheng",
      },
      {
        value: "xicheng",
        label: "Xicheng",
        children: [
          {
            value: "jinrongjie",
            label: "Jinrongjie",
          },
          {
            value: "tianqiao",
            label: "Tianqiao",
          },
        ],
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
      },
    ],
  },
];

export default function FormatRegionLabel() {
  return (
    <CSpace direction="column" size="lg" style={{ width: 320 }}>
      <CCascader options={options} placeholder="Please select ..." formatLabel={path => path.map(option => option.label).join("-")} />
    </CSpace>
  );
}
