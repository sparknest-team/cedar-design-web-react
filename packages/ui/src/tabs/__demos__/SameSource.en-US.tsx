export default function SameSource() {
  const sections = [
    { name: "overview", title: "Overview", description: "The order is confirmed." },
    { name: "tracking", title: "Tracking", description: "The parcel has left the warehouse." },
  ];
  return (
    <CTabs swipeable lazyLoad>
      <CTabs.TabsNavs aria-label="Delivery progress">
        {sections.map(({ name, title }) => <CTabs.TabNav key={name} name={name} title={title} />)}
      </CTabs.TabsNavs>
      <CTabs.TabsItems>
        {sections.map(({ name, description }) => <CTabs.TabItem key={name} name={name}>{description}</CTabs.TabItem>)}
      </CTabs.TabsItems>
    </CTabs>
  );
}
