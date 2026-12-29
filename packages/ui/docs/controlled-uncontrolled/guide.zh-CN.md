本文从实际交互结果出发，系统梳理 Cedar React 组件的受控（Controlled）、非受控（Uncontrolled）与清空输出（`emptyValue`）契约。下面的示例显式使用 `editMode="direct"`，以便先聚焦状态所有权，排除延迟编辑草稿（`click` / `dblclick`）的干扰。

## 1. 先分清四个独立问题

| 问题 | 决定它的属性与机制 | 典型例子 |
| --- | --- | --- |
| 当前值最终听谁的？ | `value`（或 `checked` / `open`）及组件的受控判定 | 父级传 `"A"` 且不更新 `state`，最终显示保持 `"A"` |
| 只想给一个初始值，后续由组件自己维护？ | `defaultValue`（或 `defaultChecked` / `defaultOpen`） | 初始 `"杭州"`，后续用户改成 `"苏州"` |
| 点击清空按钮时提出什么候选值？ | `emptyValue` | 清空时提出 `null`、`""` 或工厂函数返回值 |
| 一个值在阅读态或必填校验中是否算“空”？ | `emptyValues` 与 `emptyText`（详见[空值与阅读空文案](doc:guide/empty-values)） | `Input` 的 `null` 渲染为空白，字符串 `"EMPTY"` 渲染为字面文字 |

**受控的“控”指父组件拥有最终状态所有权**，不代表组件被禁用、不可聚焦或没有事件回调。`emptyValue` 只回答第三个问题（清空动作产生什么候选值），不会自动改变受控所有权或空值识别列表。

## 2. 非受控：只提供初始值，后续由组件内部保存

```tsx
import { useState } from "react";
import { Button } from "@cedar-design/ui-react/button";
import { Input } from "@cedar-design/ui-react/input";
import { Space } from "@cedar-design/ui-react/space";

export default function UncontrolledSeedExample() {
  const [seed, setSeed] = useState("杭州");
  const [instanceKey, setInstanceKey] = useState(0);
  const [lastCandidate, setLastCandidate] = useState<string | null>();

  return (
    <Space orientation="vertical">
      <Input
        key={instanceKey}
        defaultValue={seed}
        editMode="direct"
        onValueChange={setLastCandidate}
      />
      <div>初始种子：{seed}；最近候选：{JSON.stringify(lastCandidate)}</div>
      <Space>
        <Button onClick={() => setSeed("北京")}>只修改 defaultValue</Button>
        <Button onClick={() => setInstanceKey(k => k + 1)}>通过 key 重新挂载</Button>
      </Space>
    </Space>
  );
}
```

| 操作步骤 | 输入框当前文字 | 父级 `seed` | 原因说明 |
| --- | --- | --- | --- |
| 首次挂载 | 杭州 | 杭州 | 组件在挂载时读取一次 `defaultValue` |
| 全选并输入“苏州” | 苏州 | 杭州 | 组件内部保存编辑结果；`onValueChange` 仅观察候选，不修改 `seed` |
| 点击“只修改 defaultValue” | 仍为苏州 | 北京 | `defaultValue` 不是重置命令，后续变化不会覆盖当前实例中的用户输入 |
| 点击“通过 key 重新挂载” | 北京 | 北京 | 新实例首次挂载，重新读取最新的 `defaultValue` |

**只传入 `onValueChange` / `onChange` 而不传入 `value`，组件仍然是非受控的。** 需要由程序在运行期主动改写当前值时，请使用受控模式。

## 3. 受控且接受更新：父组件保存并回写当前值

```tsx
import { useState } from "react";
import { Button } from "@cedar-design/ui-react/button";
import { Input } from "@cedar-design/ui-react/input";
import { Space } from "@cedar-design/ui-react/space";

export default function ControlledAcceptExample() {
  const [text, setText] = useState<string | null>("A");

  return (
    <Space orientation="vertical">
      <Input value={text} editMode="direct" onValueChange={setText} />
      <div>父级状态：{JSON.stringify(text)}</div>
      <Button onClick={() => setText("C")}>父级主动设为 C</Button>
    </Space>
  );
}
```

数据流遵循标准 React 单向循环：

```text
父级 state text="A" → 通过 value="A" 传给 Input
用户输入 "B" → Input 调用 onValueChange("B") 提出候选
父级执行 setText("B") → 重新渲染并传回 value="B" → 界面确认显示 "B"
```

注意：React 原生 `<input value={null} />` 会产生受控警告，而 **Cedar React 的 `Input` 完整支持 `string | null`**，传入 `null` 时保持受控并渲染为空白文本。

## 4. 受控且拒绝或按条件筛选更新

事件触发只代表“用户提出了新候选值”，不代表值已被采纳。当父组件不更新 `state`（或按条件拦截）时，界面在本轮渲染收敛后严格保持父组件的 `value`：

```tsx
import { useState } from "react";
import { Checkbox } from "@cedar-design/ui-react/checkbox";
import { Space } from "@cedar-design/ui-react/space";
import { Switch } from "@cedar-design/ui-react/switch";

export default function ConditionalAcceptExample() {
  const [enabled, setEnabled] = useState(false);
  const [allowUpdate, setAllowUpdate] = useState(false);
  const [requested, setRequested] = useState<unknown>();

  return (
    <Space orientation="vertical">
      <Checkbox
        checked={allowUpdate}
        onValueChange={next => setAllowUpdate(next === true)}
      >
        允许父组件接受更新
      </Checkbox>
      <Switch
        value={enabled}
        onValueChange={next => {
          setRequested(next);
          if (allowUpdate && typeof next === "boolean") {
            setEnabled(next);
          }
        }}
      />
      <div>父级值：{String(enabled)}；最近候选：{JSON.stringify(requested)}</div>
    </Space>
  );
}
```

::: tip 只读与状态所有权的区别
拒绝更新用于表达业务校验、权限拦截或异步审批前的状态所有权。如果界面设计本来就不允许编辑，请直接使用组件的 `readOnly`、`readPretty` 或 `disabled` 属性，以获得完整的焦点、拷贝和无障碍语义。
:::

## 5. Cedar React 各模型属性的配对约定

不同组件可能同时拥有多个相互独立的状态模型（例如选择器的“选中值”和“下拉面板展开态”彼此独立受控）：

| 状态模型 | 受控属性 | 默认（非受控）属性 | 更新回调 | 代表组件 |
| --- | --- | --- | --- | --- |
| 通用字段值 | `value` | `defaultValue` | `onValueChange`（及提交态 `onChange`） | `Input`、`InputNumber`、`Textarea`、`Select`、`Date`、`Time`、`Slider`、`Rate` |
| 布尔勾选态 | `checked` / `value` | `defaultChecked` / `defaultValue` | `onValueChange` / `onChange` | `Checkbox`、`Radio`、`Switch` |
| 浮层展开态 | `open` | `defaultOpen` | `onOpenChange` | `Select`、`Date`、`Dialog`、`Drawer`、`Popover`、`Tooltip`、`Popconfirm` |
| 分页双模型 | `value`、`pageSize` | `defaultValue`、`defaultPageSize` | `onValueChange`、`onPageSizeChange` | `Pagination` |
| 折叠筛选栏 | `collapsed` | `defaultCollapsed` | `onCollapsedChange` | `FilterForm` |

同一个组件上可以**受控管理 `value`，同时让 `open` 保持非受控**（或反之），不存在“整个组件一刀切受控”的全局开关。在延迟确认编辑模式（`editMode="click" | "dblclick"`）下，编辑期间的临时输入属于组件内部草稿（draft），点击确认或按 Enter 才会通过 `onValueChange` / `onCommit` 向父组件提交，按 Esc 取消会直接丢弃草稿并恢复父级 `value`。

## 6. `value !== undefined` 受控判定与 `emptyValue`

对于 `Input`、`InputNumber`、`Switch`、`Slider`、`Select` 等组件，受控判定规则为：

```ts
// 判定逻辑示意
const isControlled = props.value !== undefined;
```

这意味着 `""`（空字符串）、`0`、`false` 以及组件类型允许的 `null` **全部是已定义的受控值**。只有当父组件真正把 `value={undefined}` 传回组件时，组件才会退出受控并回退到内部状态：

| 清空候选值 | 父组件处理方式 | 回传给组件的 `value` | 最终控制状态 |
| --- | --- | --- | --- |
| `null` | 原样存入 `state` | `null` | **保持受控**（适用于支持 `null` 的字段） |
| `""` | 原样存入 `state` | `""` | **保持受控** |
| `undefined` | 原样存入 `state` | `undefined` | **退回非受控模式**（`value !== undefined` 为 `false`） |
| `undefined` | 归一化为 `next ?? null` | `null` | **保持受控**（推荐写法） |
| 任意候选值 | 忽略更新，保留旧值 `"A"` | `"A"` | **保持原受控值** |

## 7. `emptyValue` 的配置形式与组件默认清空输出

组件库共享的 `resolveEmptyValue` 按以下规则区分“未配置”与“显式输出”：

| JSX 写法 | 含义 |
| --- | --- |
| 省略 `emptyValue` | 使用该组件内置的默认清空输出 |
| `emptyValue={undefined}` | 等同于省略，仍使用组件默认清空输出（**不会**强制输出 `undefined`） |
| `emptyValue={() => undefined}` | 在组件类型允许 `undefined` 时（如 `InputNumber`、`Select`、`Date`），显式要求清空动作输出 `undefined` |
| `emptyValue={null}` | 显式要求清空动作输出 `null` |
| `emptyValue="EMPTY"` | 要求清空动作输出字面字符串 `"EMPTY"` |
| `emptyValue={() => []}` | 多选场景下每次清空生成独立的新空数组 |

常见组件的默认清空候选值：

| 组件 / 交互路径 | 未配置 `emptyValue` 时的默认清空候选 |
| --- | --- |
| `Input` 点击清空按钮 | `""`（空字符串）；配置 `emptyValue={null}` 时输出 `null`，但键盘 Backspace 删光仍产生 `""` |
| `InputNumber` 点击清空按钮 | `undefined`；受控表单推荐配合 `emptyValue={null}` 与 `onValueChange={next => setQty(next ?? null)}` |
| `Select` 单选（无 `value: ""` 选项） | `""`（空字符串） |
| `Select` 单选（存在合法 `value: ""` 选项，如“全部”） | `undefined`（用于区分“选中全部”与“未选择”；受控时推荐显式传 `emptyValue={null}`） |
| `Select` 多选 | `[]`（受保护的 `disabled` 已选项会按业务规则保留） |

### 推荐实践：数值字段在父组件边界统一归一化

```tsx
import { useState } from "react";
import { InputNumber } from "@cedar-design/ui-react/input-number";

export default function NormalizedControlledNumber() {
  const [quantity, setQuantity] = useState<number | null>(12);

  return (
    <InputNumber
      value={quantity}
      emptyValue={null}
      editMode="direct"
      clearable
      onValueChange={next => {
        // 使用 ?? 而非 ||，确保有效数值 0 不会被误转为 null
        setQuantity(next ?? null);
      }}
    />
  );
}
```

## 8. 表单初始化、重置与后端传输格式解耦

界面受控状态中的空值（如 `null`）与后端接口 JSON 载荷可以完全解耦——无需为了让 `JSON.stringify` 省略字段而把 React 受控状态设为 `undefined`：

```tsx
import { useState } from "react";
import { Button } from "@cedar-design/ui-react/button";
import { Input } from "@cedar-design/ui-react/input";
import { InputNumber } from "@cedar-design/ui-react/input-number";
import { Space } from "@cedar-design/ui-react/space";

export default function FormPayloadExample() {
  const [form, setForm] = useState<{ name: string | null; quantity: number | null }>({
    name: null,
    quantity: null,
  });
  const [payloadText, setPayloadText] = useState("尚未提交");

  function handleReset() {
    setForm({ name: null, quantity: null });
  }

  function handleSubmit() {
    // 仅在序列化层将 null 映射为 undefined，UI 状态本身始终保持受控的 null
    const payload = {
      name: form.name === null ? undefined : form.name,
      quantity: form.quantity === null ? undefined : form.quantity,
    };
    setPayloadText(JSON.stringify(payload));
  }

  return (
    <Space orientation="vertical">
      <Input
        value={form.name}
        emptyValue={null}
        editMode="direct"
        clearable
        onValueChange={name => setForm(prev => ({ ...prev, name }))}
      />
      <InputNumber
        value={form.quantity}
        emptyValue={null}
        editMode="direct"
        clearable
        onValueChange={next => setForm(prev => ({ ...prev, quantity: next ?? null }))}
      />
      <Space>
        <Button onClick={handleReset}>重置表单状态</Button>
        <Button status="primary" onClick={handleSubmit}>生成提交载荷</Button>
      </Space>
      <div>提交载荷：{payloadText}</div>
    </Space>
  );
}
```

## 9. 故障排查顺序清单

1. **确认目标状态模型**：排查的是 `value`、`open`，还是 `editMode="click"` 尚未确认的内部草稿（draft）？
2. **检查真实传入值**：打印渲染期实际传给组件的 `value`（是否是 `undefined`），不要只看 TypeScript 泛型声明或界面是否空白。
3. **追踪更新回调**：在 `onValueChange` 中记录候选值，确认父组件是否调用了 `setState`，以及是否误用 `||` 把 `0` 或 `false` 过滤掉了。
4. **区分空输入路径**：候选值来自清空按钮（走 `emptyValue`）、键盘 Backspace 删光、弹层取消，还是 `Form` 的 `reset()`？
5. **核对 `emptyValue` 形式**：确认是省略、`null`、字面字符串，还是 `() => undefined` 工厂函数。
