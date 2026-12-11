export default function SameSource() {
  const sections = [
    { name: "overview", title: "概览", description: "订单已确认。" },
    { name: "tracking", title: "物流", description: "包裹已从仓库发出。" },
  ];
  return (
    <CTabs swipeable lazyLoad>
      <CTabs.TabsNavs aria-label="配送进度">
        {sections.map(({ name, title }) => <CTabs.TabNav key={name} name={name} title={title} />)}
      </CTabs.TabsNavs>
      <CTabs.TabsItems>
        {sections.map(({ name, description }) => <CTabs.TabItem key={name} name={name}>{description}</CTabs.TabItem>)}
      </CTabs.TabsItems>
    </CTabs>
  );
}
