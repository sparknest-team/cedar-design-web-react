import { useState } from "react";

const outputStyle = {
  boxSizing: "border-box",
  width: "100%",
  maxHeight: 240,
  margin: "12px 0 0",
  padding: 12,
  overflow: "auto",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--c-sys-color-surface-muted)",
  color: "var(--c-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
} as const;

export default function FormNestedData() {
  const [form, setForm] = useState({
    together: { firstname: "", lastname: "" },
    separate: { firstname: "", lastname: "" },
    posts: { post1: "", post2: "" },
    isRead: false,
  });

  return (
    <div>
      <CForm model={form} style={{ maxWidth: 600 }}>
        <CFormItem label="Username" contentFlex={false} extra="Show error messages together">
          <CRow gutter={8}>
            <CCol span={12}>
              <CFormItem
                field="together.firstname"
                validateTrigger="input"
                rules={[{ required: true, message: "First name is required" }]}
                noStyle
              >
                <CInput
                  aria-label="Combined first name"
                  value={form.together.firstname}
                  placeholder="Enter your first name..."
                  onValueChange={firstname =>
                    setForm(previous => ({ ...previous, together: { ...previous.together, firstname: firstname ?? "" } }))
                  }
                />
              </CFormItem>
            </CCol>
            <CCol span={12}>
              <CFormItem
                field="together.lastname"
                validateTrigger="input"
                rules={[{ required: true, message: "Last name is required" }]}
                noStyle
              >
                <CInput
                  aria-label="Combined last name"
                  value={form.together.lastname}
                  placeholder="Enter your last name..."
                  onValueChange={lastname =>
                    setForm(previous => ({ ...previous, together: { ...previous.together, lastname: lastname ?? "" } }))
                  }
                />
              </CFormItem>
            </CCol>
          </CRow>
        </CFormItem>
        <CFormItem label="Username" contentFlex={false}>
          <CRow gutter={8}>
            <CCol span={12}>
              <CFormItem
                field="separate.firstname"
                validateTrigger="input"
                extra="Show error messages separately"
                rules={[{ required: true, message: "First name is required" }]}
                hideLabel
              >
                <CInput
                  aria-label="Separate first name"
                  value={form.separate.firstname}
                  placeholder="Enter your first name..."
                  onValueChange={firstname =>
                    setForm(previous => ({ ...previous, separate: { ...previous.separate, firstname: firstname ?? "" } }))
                  }
                />
              </CFormItem>
            </CCol>
            <CCol span={12}>
              <CFormItem
                field="separate.lastname"
                validateTrigger="input"
                rules={[{ required: true, message: "Last name is required" }]}
                hideLabel
              >
                <CInput
                  aria-label="Separate last name"
                  value={form.separate.lastname}
                  placeholder="Enter your last name..."
                  onValueChange={lastname =>
                    setForm(previous => ({ ...previous, separate: { ...previous.separate, lastname: lastname ?? "" } }))
                  }
                />
              </CFormItem>
            </CCol>
          </CRow>
        </CFormItem>
        <CFormItem label="Posts" contentFlex={false}>
          <CSpace direction="column" align="stretch">
            <CFormItem field="posts.post1" label="Post 1">
              <CInput
                value={form.posts.post1}
                placeholder="Enter your post..."
                onValueChange={post1 =>
                  setForm(previous => ({ ...previous, posts: { ...previous.posts, post1: post1 ?? "" } }))
                }
              />
            </CFormItem>
            <CFormItem field="posts.post2" label="Post 2">
              <CInput
                value={form.posts.post2}
                placeholder="Enter your post..."
                onValueChange={post2 =>
                  setForm(previous => ({ ...previous, posts: { ...previous.posts, post2: post2 ?? "" } }))
                }
              />
            </CFormItem>
          </CSpace>
        </CFormItem>
        <CFormItem field="isRead">
          <CCheckbox
            checked={form.isRead}
            onValueChange={isRead => setForm(previous => ({ ...previous, isRead: isRead === true }))}
          >
            I have read the manual
          </CCheckbox>
        </CFormItem>
      </CForm>
      <pre aria-label="Current model" style={outputStyle}>{JSON.stringify(form, null, 2)}</pre>
    </div>
  );
}
