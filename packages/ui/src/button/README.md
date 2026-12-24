# Button

[React API 参考](./API.zh-CN.md)

[按章节阅读示例](./EXAMPLES.zh-CN.md)

- [整行按钮](__demos__/block.zh-CN.tsx)
- [按钮组继承与覆盖](__demos__/group-inheritance.zh-CN.tsx)
- [加载动画、布局与尺寸](__demos__/loading-gallery.zh-CN.tsx)

[禁用与加载链接](__demos__/disabled.zh-CN.tsx)

React Button 与 Vue 版本保持相同的设计变量、默认值、语义色、尺寸和变体。

可从包根入口或 `/button` 导入 `Button`、`ButtonGroup`、`buttonProps` 和 `buttonGroupProps`。`Button.Group` 与 `ButtonGroup` 指向同一组件。使用 `Button.setPropsDefaults({ round: true })` 设置默认圆形按钮，单个按钮可传 `round={false}` 覆盖。传 `{ round: undefined }` 恢复原默认值。

```tsx
import { useState } from "react";

export default function ButtonExample() {
  const [saved, setSaved] = useState(false);

  return (
    <CButton.Group size="md">
      <CButton status="primary" onClick={() => setSaved(true)}>
        {saved ? "已保存" : "保存"}
      </CButton>
      <CButton component="a" href="https://react.dev/reference/react-dom/components/button">帮助</CButton>
    </CButton.Group>
  );
}
```

## API 对应

- 默认插槽 → children；icon 插槽 → icon: ReactNode。
- click / touchstart → onClick / onTouchStart。
- class → className；style 使用 React CSSProperties；ref 指向原生 button / a。
- 保留 htmlType、component、autofocus 等公共语义；也接受原生 autoFocus。
- 变体 default/standard/text/outline/tonal；尺寸 xs/sm/md/lg/xl；状态 default/primary/secondary/tertiary/info/success/warning/danger。
- 加载模式 default/fill/line；动画 circle/wave/cube/rect/disappear。
- ButtonGroup 支持 status、size、variant、color、textColor、disabled、stacked、vertical、elevation。
- 禁用或加载时拦截点击；链接移除 href 并设置 aria-disabled；加载设置 aria-busy。
- 布局：block、round、stacked；外观：color、textColor、elevation；交互：ripple、focusable。

按需引入：`import { Button } from '@cedar-design/ui-react/button'`，样式引入 `@cedar-design/ui-react/button/style` 或 `@cedar-design/ui-react/button/style.css`。

当前为 alpha；没有实现 Vue 指令接口、全局 Vue 插件配置或 Vue KeepAlive 生命周期。页面无障碍名称由 children 或 aria-label 提供。

按钮组的 ref 指向原生 div。可通过 `ref.current?.buttonGroupProvider` 读取当前生效的只读组配置，包括尺寸、外观、颜色、禁用状态、排列方向和阴影。保存这个配置对象后，仍能从它读取同一按钮组后续更新的值。

可选外观为 `default`、`standard`、`text`、`outline` 和 `tonal`，按钮默认使用 `outline`。选择外观、尺寸和背景即可比较八种语义状态。[比较按钮状态](./__demos__/variants.zh-CN.tsx)

## 表单提交与重置

操作栏位于表单外时，在按钮上用 `form` 指定表单的 `id`。提交按钮会触发该表单的原生校验。用 `new FormData(form, submitter)` 读取时，按钮的 `name` 和 `value` 也会包含在结果里。重置按钮会恢复关联表单中非受控字段的初始值。

```tsx
import { useState } from "react";

export default function HandoverForm() {
  const [submitted, setSubmitted] = useState("");
  const [previewStatus, setPreviewStatus] = useState("");
  return (
    <CForm
      onSubmit={(_result, event) => {
        setSubmitted(String(new FormData(event.currentTarget).get("location") ?? ""));
      }}
      onReset={() => setSubmitted("")}
    >
      <CFormItem label="交接地点">
        <CInput name="location" defaultValue="收货区" />
      </CFormItem>
      <CSpace wrap size={12}>
        <CButton htmlType="submit">提交地点</CButton>
        <CButton htmlType="reset">重置地点</CButton>
        <CButton focusable={false}>跳过键盘聚焦</CButton>
        <CButton
          onFocus={() => setPreviewStatus("预览按钮已聚焦")}
          onBlur={() => setPreviewStatus("预览按钮已失焦")}
          onClick={() => setPreviewStatus("已触发预览")}
        >
          预览地点
        </CButton>
      </CSpace>
      <output aria-live="polite">{submitted}</output>
      <output aria-live="polite">{previewStatus}</output>
    </CForm>
  );
}
```

通过 Portal 将输入框渲染到按钮外部时，可以在输入框中打字而不触发按钮快捷键。按钮的 `onKeyDown`、`onKeyUp` 及其捕获回调仅处理来自按钮及其 DOM 子节点的按键。 外部菜单中的按钮可以用 Enter 激活。触发按钮上的点击、按下指针、触摸开始、聚焦和失焦捕获回调只监听自身 DOM 内的交互。

## 按钮与输入框尺寸

```tsx
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ButtonSizes() {
  return <section aria-label="按钮与输入框尺寸" style={{ display: "grid", gap: 16 }}>
    {sizes.map(size => <div key={size} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
      <span>{size}</span>
      <CInput size={size} aria-label={`关键词 ${size}`} placeholder="关键词" style={{ width: 140 }} />
      <CButton size={size}>按钮</CButton>
      <CButton size={size} icon={<CIconSearch />}>搜索</CButton>
    </div>)}
    <CButton block>占满整行</CButton>
  </section>;
}
```

## 按钮组内容

```tsx
import { useState } from "react";

export default function GroupContent() {
  const [stacked, setStacked] = useState(false);
  const [vertical, setVertical] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox checked={stacked} onValueChange={next => setStacked(next === true)}>图标与文字上下排列</CCheckbox>
        <CCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>纵向按钮组</CCheckbox>
        <CCheckbox checked={loading} onValueChange={next => setLoading(next === true)}>保存按钮加载中</CCheckbox>
      </CSpace>
      <CButton.Group aria-label="保存或取消" status="primary" stacked={stacked} vertical={vertical}>
        <CButton icon={<CIconCheck />} loading={loading}>保存</CButton>
        <CButton icon={<CIconClose />}>取消</CButton>
      </CButton.Group>
    </CSpace>
  );
}
```

## 水波与阴影

```tsx
import { useState } from "react";

export default function ButtonFeedback() {
  const [ripple, setRipple] = useState(true);
  const [elevation, setElevation] = useState(0);

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap align="center">
        <CCheckbox checked={ripple} onValueChange={next => setRipple(next === true)}>水波反馈</CCheckbox>
        <label>
          阴影层级
          <CInputNumber
            min={0}
            max={24}
            value={elevation}
            onValueChange={next => setElevation(typeof next === "number" ? next : 0)}
            aria-label="按钮阴影层级"
          />
        </label>
      </CSpace>
      <CButton variant="default" ripple={ripple} elevation={elevation}>点击比较反馈</CButton>
    </CSpace>
  );
}
```
