import { useRef, useState } from "react";

export default function TagDynamicList() {
  const [tags, setTags] = useState(["Tag 1", "Tag 2", "Tag 3"]);
  const [draft, setDraft] = useState("");
  const [editing, setEditing] = useState(false);
  const finishing = useRef(false);

  function addTag() {
    if (finishing.current) return;
    finishing.current = true;
    const label = draft.trim();
    if (label) setTags((previous) => [...previous, label]);
    setDraft("");
    setEditing(false);
  }

  function edit() {
    finishing.current = false;
    setEditing(true);
  }

  return (
    <CSpace wrap>
      {tags.map((tag, index) => (
        <CTag
          key={index + "/" + tag}
          closable={index !== 0}
          onClose={() =>
            setTags((previous) => previous.filter((value) => value !== tag))
          }
        >
          {tag}
        </CTag>
      ))}
      {editing ? (
        <CInput
          aria-label="Tag name"
          autoFocus
          size="xs"
          style={{ width: 90 }}
          value={draft}
          onValueChange={(next) => setDraft(next ?? "")}
          onPressEnter={addTag}
          onBlur={addTag}
        />
      ) : (
        <CTag
          role="button"
          tabIndex={0}
          icon={<CIconPlus aria-hidden="true" />}
          style={{
            width: 90,
            backgroundColor: "var(--c-sys-color-fill-subtle)",
            border: "1px dashed var(--c-sys-color-fill-default)",
            cursor: "pointer",
          }}
          onClick={edit}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              edit();
            }
          }}
        >
          Add Tag
        </CTag>
      )}
    </CSpace>
  );
}
