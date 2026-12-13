## Button API

从 `@cedar-design/ui-react/button` 导入 `Button`、`ButtonGroup` 及相关类型，从 `@cedar-design/ui-react/button/style` 导入样式。

### Button 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `SemanticStatus` | - | 八种语义状态色；省略时继承 `ButtonGroup`，无分组时使用 `'default'`。 |
| `variant` | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | - | 视觉变体；省略时继承 `ButtonGroup`，默认回退到 `'outline'`。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | 按钮尺寸；依次读取 `Button`、`ButtonGroup`、`ConfigProvider` 的配置，最终回退为 `'md'`。 |
| `component` | `'button' \| 'a'` | `'button'` | 底层渲染标签；导航链接可使用 `component="a"` 配合 `href`。 |
| `htmlType` | `'button' \| 'submit' \| 'reset'` | `'button'` | 原生 `button` 元素的 `type` 属性。 |
| `href` | `string` | - | `component="a"` 时的目标链接地址；处于禁用或加载状态时会移除生效的 `href` 并阻止激活。 |
| `form` | `string` | - | 提交或重置按钮通过表单 `id` 关联外部原生表单。 |
| `formAction` | `string \| ((formData: FormData) => void \| Promise<void>)` | - | 覆盖该提交按钮触发的表单提交目标；在 React 19 中可传入函数作为该提交按钮的表单操作。 |
| `shape` | `'default' \| 'rounded' \| 'pill' \| 'circle'` | - | 按钮圆角形态；省略时继承 `ButtonGroup`，默认回退到 `'default'`。 |
| `block` | `boolean` | `false` | 是否撑满父容器可用宽度。 |
| `disabled` | `boolean` | - | 阻止按钮激活；省略时继承 `ButtonGroup`，显式传 `false` 可覆盖组的禁用状态。原生按钮同时遵循 `fieldset` 的禁用规则（含首个 `legend` 的例外）。 |
| `loading` | `boolean` | `false` | 显示等待反馈并阻止激活，同时将 `aria-busy` 设为 `true`。加载状态由调用方管理。 |
| `loadingMode` | `'default' \| 'fill' \| 'line'` | `'default'` | 加载呈现方式：`'default'` 显示行内指示器，`'fill'` 遮盖按钮表面（同时为辅助技术保留可访问名称），`'line'` 显示底部进度线。 |
| `loadingType` | `'circle' \| 'wave' \| 'cube' \| 'rect' \| 'disappear'` | `'circle'` | 旋转加载指示器动画类型。 |
| `loadingSize` | `ComponentSize \| number` | - | 加载指示器尺寸，接受尺寸名或像素值，默认跟随按钮尺寸（`'line'` 模式不使用此项）。 |
| `loadingColor` | `string` | `'currentColor'` | 加载指示器颜色；`'line'` 模式仅读取此颜色配置。 |
| `stacked` | `boolean` | - | 是否将图标堆叠排列在文案上方；省略时继承 `ButtonGroup`，默认 `false`。 |
| `color` | `string` | - | 自定义外观底色，可从 `ButtonGroup` 继承。 |
| `textColor` | `string` | - | 自定义文字颜色，可从 `ButtonGroup` 继承。 |
| `elevation` | `boolean \| number` | `false` | 用于 `'default'` 外观的阴影层级；`true` 等同于 `1` 级，数值会取整并限制在 `0–24` 级。组内按钮由 `ButtonGroup` 统一管理阴影。 |
| `ripple` | `boolean` | `true` | 是否开启点击水波纹反馈。 |
| `focusable` | `boolean` | `true` | 是否参与键盘焦点顺序；设为 `false` 后从顺序 `Tab` 导航中移除。 |
| `autofocus` | `boolean` | `false` | 组件级初始自动聚焦属性。 |
| `autoFocus` | `boolean` | - | React 原生初始自动聚焦属性。 |
| `aria-label` | `string` | - | 原生 ARIA 标签，透传到根节点；纯图标按钮请务必提供可访问名称。 |
| `aria-labelledby` | `string` | - | 关联外部标签元素 ID 的原生 ARIA 属性，透传到根节点。 |
| `aria-busy` | `Booleanish` | - | 原生忙碌状态 ARIA 属性；组件处于内部 `loading` 时自动设为 `true`。 |

### Button 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `icon` | `ReactNode` | 按钮图标节点；设置 `stacked` 时展示在文案上方。 |
| `children` | `ReactNode` | 按钮文案或自定义内容节点。加载时保留可访问名称，`loadingMode="fill"` 会遮盖可见文案。 |

### Button 事件回调

禁用或加载状态下会阻止激活并移除生效的 `href`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement \| HTMLAnchorElement>) => void \| Promise<unknown>` | 以 React 鼠标事件通知原生激活，返回值不控制 `loading`。回调返回的 `Promise` 被拒绝时，按钮通过所属浏览器窗口报告异常；点击捕获或冒泡回调中同步再次触发同一个按钮时，按钮只激活一次，提交按钮也只提交一次。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 绑定在实际 `button` 或 `a` 元素上的键盘按下回调。 |
| `onPointerDown` | `(event: PointerEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 绑定在实际 `button` 或 `a` 元素上的指针按下回调。 |
| `onTouchStart` | `(event: TouchEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 绑定在实际 `button` 或 `a` 元素上的触摸开始回调。 |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 绑定在实际 `button` 或 `a` 元素上的聚焦回调。 |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 绑定在实际 `button` 或 `a` 元素上的失焦回调。 |

### Button 实例引用

`ref`（类型 `ButtonInstance`，即 `HTMLButtonElement | HTMLAnchorElement`）指向实际渲染的原生 `button` 或 `a` 元素。

### ButtonGroup 属性

`Button.Group` 与 `ButtonGroup` 指向同一按钮组组件，根节点默认 `role="group"`。子按钮上的显式配置可覆盖按钮组提供的默认值。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `SemanticStatus` | `'default'` | 组内子按钮继承的默认语义状态色。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | 组内子按钮继承的默认尺寸；省略时继承 `ConfigProvider`。 |
| `variant` | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'outline'` | 组内子按钮继承的默认视觉变体。 |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | 组内子按钮继承的默认圆角形态。 |
| `color` | `string` | - | 组内子按钮继承的默认底色。 |
| `textColor` | `string` | - | 组内子按钮继承的默认文字颜色。 |
| `disabled` | `boolean` | `false` | 组内子按钮的默认禁用状态；子按钮显式传入 `disabled={false}` 可单独启用。 |
| `stacked` | `boolean` | `false` | 组内子按钮的默认图标堆叠状态。 |
| `vertical` | `boolean` | `false` | 控制直属子按钮纵向（`true`）或横向（`false`）排列。 |
| `elevation` | `boolean \| number` | `false` | 当变体为 `'default'` 且未禁用时，由按钮组统一提供阴影层级。 |
| `aria-label` | `string` | - | 为按钮组（`role="group"`）提供可访问名称。 |
| `aria-labelledby` | `string` | - | 通过外部元素 ID 为按钮组（`role="group"`）命名。 |

### ButtonGroup 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 按钮组内的子按钮节点；合并边框与圆角样式作用于组内直接相邻的按钮节点。 |

### ButtonGroup 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 组内子按钮点击可沿标准 React 事件路径冒泡至按钮组根节点触发此回调。 |

### ButtonGroup 实例引用

`ref`（类型 `ButtonGroupInstance`）指向原生分组 `HTMLDivElement`，并附带只读的 `buttonGroupProvider` 属性用于查看当前生效的组配置。
