const names = ["苏格拉底", "巴尔扎克", "柏拉图"];
const avatarSrc = [
  "https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/a8c8cdb109cb051163646151a4a5083b.png~tplv-uwbnlip3yd-webp.webp",
  "https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/e278888093bef8910e829486fb45dd69.png~tplv-uwbnlip3yd-webp.webp",
  "https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/9eeb1800d9b78349b24682c3518ac4a3.png~tplv-uwbnlip3yd-webp.webp",
];
const imageSrc = [
  "https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/29c1f9d7d17c503c5d7bf4e538cb7c4f.png~tplv-uwbnlip3yd-webp.webp",
  "https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/04d7bc31dd67dcdf380bc3f6aa07599f.png~tplv-uwbnlip3yd-webp.webp",
  "https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/1f61854a849a076318ed527c8fca1bbf.png~tplv-uwbnlip3yd-webp.webp",
];

const dataSource = names.map((title, index) => ({
  avatar: avatarSrc[index],
  title,
  description:
    "北京字节跳动科技有限公司是一家位于中国的企业，旗下拥有今日头条、西瓜视频、抖音与火山引擎等产品。",
  imageSrc: imageSrc[index],
}));

export default function ListActions() {
  return (
    <CList
      bordered={false}
      data={dataSource}
      renderItem={({ item }) => (
        <CListItem
          key={item.title}
          prefix={<CAvatar shape="square" imageUrl={item.avatar} alt="头像" />}
          suffix={
            <CImage
              src={item.imageSrc}
              alt="封面"
              width={120}
              height={80}
              radius="var(--c-border-radius-md)"
              objectFit="cover"
              previewDisabled
              block
            />
          }
        >
          <div style={{ fontWeight: "var(--c-font-weight-500)" }}>{item.title}</div>
          <div style={{ marginTop: 4, color: "var(--c-sys-color-content-secondary)" }}>{item.description}</div>
        </CListItem>
      )}
    />
  );
}
