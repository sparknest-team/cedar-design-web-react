const labelStyle = {
  color: "var(--c-sys-color-content-tertiary)",
  fontSize: "var(--c-font-size-sm)",
};
export default function AvatarGroupLayout() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="group"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>group</h4>
        <CSpace direction="column" size={24}>
          <CSpace direction="column" size={8}>
            <span style={labelStyle}>Default overlay</span>
            <CAvatarGroup>
              <CAvatar
                imageUrl="https://cedar.show/vue/cat.jpg"
                alt="User one"
                bordered
              />
              <CAvatar
                imageUrl="https://cedar.show/vue/cat2.jpg"
                alt="User two"
                bordered
              />
              <CAvatar
                imageUrl="https://cedar.show/vue/cat.jpg"
                alt="User three"
                bordered
              />
              <CAvatar bordered>+2</CAvatar>
            </CAvatarGroup>
          </CSpace>
          <CSpace direction="column" size={8}>
            <span style={labelStyle}>max-count + max-style</span>
            <CAvatarGroup
              maxCount={3}
              size={48}
              maxStyle={{
                backgroundColor: "#1d2129",
                color: "#fff",
              }}
            >
              <CAvatar
                imageUrl="https://cedar.show/vue/cat.jpg"
                alt="User one"
              />
              <CAvatar
                imageUrl="https://cedar.show/vue/cat2.jpg"
                alt="User two"
              />
              <CAvatar color="#00bebe">A</CAvatar>
              <CAvatar color="#f59e0b">B</CAvatar>
              <CAvatar color="#ef4444">C</CAvatar>
            </CAvatarGroup>
          </CSpace>
          <CSpace direction="column" size={8}>
            <span style={labelStyle}>z-index-ascend</span>
            <CAvatarGroup zIndexAscend>
              <CAvatar
                imageUrl="https://cedar.show/vue/cat.jpg"
                alt="User one"
              />
              <CAvatar
                imageUrl="https://cedar.show/vue/cat2.jpg"
                alt="User two"
              />
              <CAvatar color="#7b61ff">CD</CAvatar>
            </CAvatarGroup>
          </CSpace>
          <CSpace direction="column" size={8}>
            <span style={labelStyle}>shape="square" · offset="-16"</span>
            <CAvatarGroup shape="square" offset={-16} size={40}>
              <CAvatar
                imageUrl="https://cedar.show/vue/cat.jpg"
                alt="User one"
              />
              <CAvatar
                imageUrl="https://cedar.show/vue/cat2.jpg"
                alt="User two"
              />
              <CAvatar color="#00bebe">A</CAvatar>
              <CAvatar color="#7b61ff">B</CAvatar>
            </CAvatarGroup>
          </CSpace>
        </CSpace>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="group-vertical"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>group vertical</h4>
        <CSpace align="flex-end" size={32} wrap>
          <CSpace direction="column" size={8}>
            <span style={labelStyle}>offset = -12</span>
            <CAvatarGroup vertical offset={-12}>
              <CAvatar
                imageUrl="https://cedar.show/vue/cat.jpg"
                alt="User one"
                bordered
              />
              <CAvatar
                imageUrl="https://cedar.show/vue/cat2.jpg"
                alt="User two"
                bordered
              />
              <CAvatar
                imageUrl="https://cedar.show/vue/cat.jpg"
                alt="User three"
                bordered
              />
              <CAvatar bordered>+2</CAvatar>
            </CAvatarGroup>
          </CSpace>
          <CSpace direction="column" size={8}>
            <span style={labelStyle}>offset = -20</span>
            <CAvatarGroup vertical offset={-20} size={48}>
              <CAvatar
                imageUrl="https://cedar.show/vue/cat.jpg"
                alt="User one"
                bordered
              />
              <CAvatar
                imageUrl="https://cedar.show/vue/cat2.jpg"
                alt="User two"
                bordered
              />
              <CAvatar color="#00bebe">A</CAvatar>
            </CAvatarGroup>
          </CSpace>
        </CSpace>
      </section>
    </div>
  );
}
