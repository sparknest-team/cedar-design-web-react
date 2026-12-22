# Form

具有数据收集、校验和提交功能的表单，搭配 `FormItem` 使用。标签由 `FormItem` 的 `label` 属性负责渲染，控件本身只提供占位文案；输入与选择字段默认使用 `outline` 外观。

[React API 参考](./API.zh-CN.md) · [按章节阅读示例](./EXAMPLES.zh-CN.md)

## 表单状态继承

```tsx
import { useId, useState } from "react";
import { useFormItem } from "@cedar-design/ui-react/form";

function DeliveryNote({ id, value, onChange }: { id: string; value: string; onChange(value: string): void }) {
  const { mergedDisabled, mergedReadonly, mergedSize, mergedStatus, eventHandlers } = useFormItem();
  return (
    <CInput
      id={id}
      aria-label="配送备注"
      disabled={mergedDisabled}
      readOnly={mergedReadonly}
      size={mergedSize}
      status={mergedStatus}
      value={value}
      onBlur={eventHandlers?.onBlur}
      onValueChange={next => {
        onChange(next ?? "");
        eventHandlers?.onInput?.();
      }}
    />
  );
}

export default function NotificationSettings() {
  const [includePhone, setIncludePhone] = useState(false);
  const noteId = useId();
  const [locked, setLocked] = useState(true);
  const [delivery, setDelivery] = useState(false);
  const [urgent, setUrgent] = useState(true);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);
  return (
    <CSpace direction="column" align="stretch" size={16}>
      <div>
        <CButton onClick={() => setLocked(previous => !previous)}>
          {locked ? "允许编辑" : "锁定表单"}
        </CButton>
      </div>
      <CForm
        layout="horizontal"
        autoLabelWidth
        itemDivider
        labelAlign="start"
        disabled={locked}
        scrollToError="start"
        scrollToErrorOffsetY="12px"
        model={{ delivery, urgent, note }}
        onModelChange={next => {
          setDelivery(next.delivery === true);
          setUrgent(next.urgent === true);
          setNote(String(next.note ?? ""));
        }}
        onReset={() => setSaved(false)}
        onSubmitSuccess={() => setSaved(true)}
      >
        <CForm.Item field="delivery" tooltip="配送状态变化时接收通知。" label="配送通知" help="解锁后可以修改配送通知。">
          <CSwitch value={delivery} onChange={value => { setDelivery(value === true); setSaved(false); }} />
        </CForm.Item>
        <CForm.Item label="紧急通知" field="urgent" disabled={false} rules={{ type: "boolean", true: true, message: "请开启紧急通知后再保存。" }}>
          <CSwitch value={urgent} onChange={value => { setUrgent(value === true); setSaved(false); }} />
        </CForm.Item>
        <CForm.Item htmlFor={noteId} field="note" label="配送备注" validateTrigger="blur" rules={{ maxLength: 60, message: "配送备注最多可填 60 个字符。" }}>
          <DeliveryNote id={noteId} value={note} onChange={value => { setNote(value); setSaved(false); }} />
        </CForm.Item>
        <CSpace>
          <CButton htmlType="submit" status="primary">保存设置</CButton>
          <CButton htmlType="reset">重置设置</CButton>
        </CSpace>
        {saved && <p role="status">设置已保存。</p>}
      </CForm>
      <section aria-label="配送联系方式">
        <CCheckbox checked={includePhone} onValueChange={checked => setIncludePhone(checked === true)}>
          添加联系电话
        </CCheckbox>
        <CForm.Item label="配送联系方式">
          <CSpace wrap>
            <CInput type="email" aria-label={includePhone ? "电子邮箱" : undefined} />
            {includePhone && <CInput type="tel" aria-label="联系电话" />}
          </CSpace>
        </CForm.Item>
      </section>
    </CSpace>
  );
}
```

表单项默认在值变更时校验。Input 输入文字会触发 `input`，确认已修改的值会触发 `change`。Switch 切换值会触发 `change`。在 Form.Item 上设置 `validateTrigger={["input", "blur"]}`，可以在输入和失焦时检查字段。传入空数组后，字段仍会在提交表单或显式调用 `validate`、`validateField` 时校验。

字段编辑器打开时提交表单，焦点会回到编辑器，`onSubmitFailed` 会收到 `errors.editing`。确认或取消草稿后可以重新提交。

确认草稿时，字段规则可以读取草稿值，校验上下文中的对应字段也会取草稿值。校验失败时，编辑器保持打开，可以直接修改。校验通过后，已修改的值会进入 `beforeCommit`，守卫放行后才触发 `onChange`。

通过 Form 的 ref 调用 `resetFields()` 可以重置所有已挂载字段，也可以传入字段路径或路径数组来指定范围。表单内的重置按钮会重置所有已挂载字段。示例通过 `onModelChange` 接收重置后的模型。使用 `setFields` 可以修改指定值或显示服务端返回的提示，例如 `formRef.current?.setFields({ urgent: { message: "请确认此设置。" } })`。

设置 `scrollToError="start"` 或 `"end"`，可按页面顺序定位到第一个或最后一个错误字段。使用 `scrollToErrorOffsetY` 为固定页头留出距离，也可通过 Form 的 ref 调用 `scrollToField(field)` 主动定位。

例如，表单的 `id="order"` 时，`scrollToField("rows[0].name")` 会定位到表单内 ID 为 `order-rows_0_name` 的字段内容。相同 ID 出现多次时取当前页面顺序中的第一项。

水平布局下，`autoLabelWidth` 会将参与测量的标签列对齐到最宽的可见标签。单个 Form.Item 可用 `labelColFlex` 指定自己的宽度。标签和控件分别通过 `labelAlign`、`contentAlign` 设置对齐方向。

从包根入口或 `/form` 子路径导入 `formProps`、`formItemProps`。使用 `Form.setPropsDefaults` 设置表单默认值，使用 `Form.Item.setPropsDefaults` 设置字段默认值。设置 `feedback` 后，Input、InputNumber 和 Textarea 会随校验状态显示反馈图标。

## 无障碍与进阶说明

- 通过 `setFields` 显示服务端错误。校验请求抛错后，已有错误仍可读取，下一次校验成功后会清除。
- React 19.2 及以上的 `Activity` 隐藏 `noStyle` 字段时，父级会移除它的可见校验说明。隐藏期间可用 `setFields` 更新错误，重新显示时会恢复最新说明。
- 当 Input 或 Slider 的编辑弹层挂载到另一个 DOM 根节点时，表单错误或纯文本帮助说明会在弹层内提供。若要引用自定义提示元素，请将弹层挂载到与提示相同的根节点。

## TypeScript 类型

表单类型可从包根入口或 `/form` 导入。标签列和控件列配置使用 `FormColProps`，标签宽度使用 `FormLabelFlex`。必填星号位置和字段校验状态分别使用 `FormItemAsteriskPosition` 和 `FormItemValidateStatus`。

`await form.validate()` 的结果类型是 `FormValidateErrors`。校验通过时返回 `undefined`，失败时可按字段名读取校验错误。`onSubmitFailed` 回调中的每项错误使用 `FormSubmitError`，也涵盖字段仍在编辑而无法提交的情况。

表单编辑模式使用 `FormFieldEditMode`，可复用的草稿提交守卫使用 `FormBeforeFieldCommit`。守卫接收草稿值、原值和取消信号，触发事件为可选项。`FormEmits` 描述提交和重置回调。`FormSlots` 和 `FormItemSlots` 描述 React 内容属性，包括 `children` 及表单项的 `label`、`help`、`extra`。
