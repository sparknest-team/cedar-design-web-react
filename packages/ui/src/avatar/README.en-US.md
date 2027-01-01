# Avatar

```tsx
import { useState } from "react";

export default function ProfileAvatar() {
  const [work, setWork] = useState(false);
  return (
    <section>
      <CAvatar size={48} shape={work ? "square" : "circle"}
        triggerAriaLabel="Switch profile" triggerIcon={<span aria-hidden="true">↔</span>}
        onClick={() => setWork(value => !value)}>
        {work ? "AL" : "A"}
      </CAvatar>
      <p>{work ? "Work profile" : "Personal profile"}</p>
    </section>
  );
}
```

## Reviewer group

```tsx
export default function Reviewers() {
  return (
    <section>
      <CAvatarGroup maxCount={2} size={40} shape="circle" maxPopoverProps={{ title: "More reviewers" }}>
        <CAvatar>Ada</CAvatar><CAvatar>Kai</CAvatar><CAvatar>Jo</CAvatar>
      </CAvatarGroup>
      <CPopover title="Review status" content="Waiting for feedback.">
        <CButton size="sm">View status</CButton>
      </CPopover>
    </section>
  );
}
```

## Profile image fallback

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
      <CAvatar size={48} imageUrl={useBackup ? backup : broken} alt="Ada’s profile photo"
        errorContent={<span role="img" aria-label="Ada’s profile photo">AL</span>} />
      <CButton onClick={() => setUseBackup(value => !value)}>
        {useBackup ? "Try broken photo" : "Load backup photo"}
      </CButton>
    </div>
  );
}
```

## Default props

The package root and avatar entry export `avatarProps` and `avatarGroupProps`. For example, `avatarProps.shape.validator("square")` returns true. Configure standalone avatars with `Avatar.setPropsDefaults` and group shape, size or visible count with `Avatar.Group.setPropsDefaults`. For private storage presigned avatars, use `resolveUrl({ src })` for on-demand loading (honoring `lazy` viewport observation) and single 403 refresh while keeping `imageUrl` a plain string.
