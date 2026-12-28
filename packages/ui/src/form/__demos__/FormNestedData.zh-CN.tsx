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
        <CFormItem label="姓名" contentFlex={false} extra="合并展示校验信息">
          <CRow gutter={8}>
            <CCol span={12}>
              <CFormItem
                field="together.firstname"
                validateTrigger="input"
                rules={[{ required: true, message: "请输入名字" }]}
                noStyle
              >
                <CInput
                  aria-label="合并校验名字"
                  value={form.together.firstname}
                  placeholder="请输入名字..."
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
                rules={[{ required: true, message: "请输入姓氏" }]}
                noStyle
              >
                <CInput
                  aria-label="合并校验姓氏"
                  value={form.together.lastname}
                  placeholder="请输入姓氏..."
                  onValueChange={lastname =>
                    setForm(previous => ({ ...previous, together: { ...previous.together, lastname: lastname ?? "" } }))
                  }
                />
              </CFormItem>
            </CCol>
          </CRow>
        </CFormItem>
        <CFormItem label="姓名" contentFlex={false}>
          <CRow gutter={8}>
            <CCol span={12}>
              <CFormItem
                field="separate.firstname"
                validateTrigger="input"
                extra="独立展示校验信息"
                rules={[{ required: true, message: "请输入名字" }]}
                hideLabel
              >
                <CInput
                  aria-label="独立校验名字"
                  value={form.separate.firstname}
                  placeholder="请输入名字..."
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
                rules={[{ required: true, message: "请输入姓氏" }]}
                hideLabel
              >
                <CInput
                  aria-label="独立校验姓氏"
                  value={form.separate.lastname}
                  placeholder="请输入姓氏..."
                  onValueChange={lastname =>
                    setForm(previous => ({ ...previous, separate: { ...previous.separate, lastname: lastname ?? "" } }))
                  }
                />
              </CFormItem>
            </CCol>
          </CRow>
        </CFormItem>
        <CFormItem label="岗位" contentFlex={false}>
          <CSpace direction="column" align="stretch">
            <CFormItem field="posts.post1" label="岗位 1">
              <CInput
                value={form.posts.post1}
                placeholder="请输入岗位..."
                onValueChange={post1 =>
                  setForm(previous => ({ ...previous, posts: { ...previous.posts, post1: post1 ?? "" } }))
                }
              />
            </CFormItem>
            <CFormItem field="posts.post2" label="岗位 2">
              <CInput
                value={form.posts.post2}
                placeholder="请输入岗位..."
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
            我已阅读操作手册
          </CCheckbox>
        </CFormItem>
      </CForm>
      <pre aria-label="当前模型" style={outputStyle}>{JSON.stringify(form, null, 2)}</pre>
    </div>
  );
}
