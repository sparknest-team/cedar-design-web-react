import { useRef, useState } from "react";

interface PostItem {
  id: number;
  value: string;
}

export default function FormDynamic() {
  const nextId = useRef(2);
  const [name, setName] = useState("");
  const [posts, setPosts] = useState<PostItem[]>([{ id: 1, value: "" }]);

  const model = {
    name,
    posts: posts.map(({ value }) => ({ value })),
  };

  function handleAdd() {
    setPosts(previous => [...previous, { id: nextId.current++, value: "" }]);
  }

  function handleDelete(id: number) {
    setPosts(previous => previous.filter(item => item.id !== id));
  }

  return (
    <CSpace direction="column" align="stretch" size={12}>
      <CForm
        model={model}
        style={{ maxWidth: 600 }}
        onModelChange={next => {
          setName(String(next.name ?? ""));
          if (Array.isArray(next.posts)) {
            setPosts(previous =>
              next.posts instanceof Array
                ? next.posts.map((item, index) => ({
                    id: previous[index]?.id ?? nextId.current++,
                    value: String((item as { value?: unknown } | undefined)?.value ?? ""),
                  }))
                : previous,
            );
          }
        }}
      >
        <CFormItem field="name" label="用户名">
          <CInput
            value={name}
            placeholder="请输入用户名..."
            onValueChange={value => setName(value ?? "")}
          />
        </CFormItem>
        {posts.map((post, index) => (
          <CFormItem key={post.id} field={`posts[${index}].value`} label={`岗位-${index}`}>
            <CInput
              value={post.value}
              placeholder="请输入岗位..."
              onValueChange={value =>
                setPosts(previous =>
                  previous.map(item => (item.id === post.id ? { ...item, value: value ?? "" } : item)),
                )
              }
            />
            <CButton style={{ marginLeft: 10 }} onClick={() => handleDelete(post.id)}>
              删除
            </CButton>
          </CFormItem>
        ))}
      </CForm>
      <div>
        <CButton onClick={handleAdd}>添加岗位</CButton>
      </div>
      <pre style={{ boxSizing: "border-box", width: "100%", maxHeight: 240, margin: 0, padding: 12, overflow: "auto", whiteSpace: "pre-wrap", overflowWrap: "anywhere", borderRadius: 6, background: "var(--c-sys-color-surface-muted)", color: "var(--c-sys-color-content-secondary)", fontSize: 12, lineHeight: 1.6 }}>
        {JSON.stringify(model, null, 2)}
      </pre>
    </CSpace>
  );
}
