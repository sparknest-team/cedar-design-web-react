# 头像

```tsx
import { useState } from "react";

export default function ProfileAvatar() {
  const [work, setWork] = useState(false);
  return (
    <section>
      <CAvatar size={48} shape={work ? "square" : "circle"}
        triggerAriaLabel="切换身份" triggerIcon={<span aria-hidden="true">↔</span>}
        onClick={() => setWork(value => !value)}>
        {work ? "林" : "小林"}
      </CAvatar>
      <p>{work ? "工作身份" : "个人身份"}</p>
    </section>
  );
}
```

## 审核人分组

```tsx
export default function Reviewers() {
  return (
    <section>
      <CAvatarGroup maxCount={2} size={40} shape="circle" maxPopoverProps={{ title: "其他审核人" }}>
        <CAvatar>小林</CAvatar><CAvatar>小周</CAvatar><CAvatar>小吴</CAvatar>
      </CAvatarGroup>
      <CPopover title="审核状态" content="正在等待反馈。">
        <CButton size="sm">查看状态</CButton>
      </CPopover>
    </section>
  );
}
```

## 头像加载失败

```tsx
import { useState } from "react";

const broken = "data:image/png;base64,AA==";
const backup = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#dcebf5"/><g fill="#395979"><circle cx="24" cy="17" r="8"/><ellipse cx="24" cy="44" rx="16" ry="15"/></g></svg>'
);

export default function ProfileImageFallback() {
  const [useBackup, setUseBackup] = useState(false);
  return (
    <div>
      <CAvatar size={48} imageUrl={useBackup ? backup : broken} alt="小林的头像"
        errorContent={<span role="img" aria-label="小林的头像">林</span>} />
      <CButton onClick={() => setUseBackup(value => !value)}>
        {useBackup ? "切换到失效照片" : "加载备用照片"}
      </CButton>
    </div>
  );
}
```

## 默认属性

通过包根或 avatar 子路径导入 `avatarProps`、`avatarGroupProps`。例如，`avatarProps.shape.validator("square")` 返回 true。使用 `Avatar.setPropsDefaults` 配置单头像默认值，使用 `Avatar.Group.setPropsDefaults` 配置头像组的形状、尺寸或显示数量。私有存储临时签名头像可通过 `resolveUrl({ src })` 按需获取（配合 `lazy` 视口懒解析）并在 403 签名过期时自动单次刷新，保持 `imageUrl` 为纯字符串。
