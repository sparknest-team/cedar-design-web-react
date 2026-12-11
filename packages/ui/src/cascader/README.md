# Cascader 级联选择

[API 参考](./API.zh-CN.md)

从 `@cedar-design/ui-react/cascader` 导入默认组件，用 `@cedar-design/ui-react/cascader/style` 引入样式。需要常驻菜单时，可以单独使用 `CascaderPanel`。它与 `Cascader.CascaderPanel` 指向相同组件。

## 选择与搜索

| 属性 | 用法 |
| --- | --- |
| `value`、`defaultValue` | 简单单选的初始值为空字符串，路径单选为 undefined，多选为空数组。显式传入 value 时由父组件管理选值。 |
| `pathMode`、`multiple` | 路径模式提交从根到选项的各级值，例如华东、上海对应的键组成的数组。多选路径提交路径数组的数组。 |
| `checkStrictly` | 允许选择分支并独立维护其选中状态。默认多选分支会勾选可选的后代叶子。 |
| `virtualListProps` | 为每一列单独设置虚拟视口。例如 `{ height: 144, estimatedSize: 36, buffer: 1 }`。使用方向键跨越视口时，目标项会滚入视野并获得焦点。 |
| `options`、`fieldNames`、`loadMore` | 传入嵌套选项与字段映射。loadMore 接收要展开的原始选项和子项回调。字段组件的 options 还支持接收查询和 AbortSignal 上下文的加载函数。 |
| `filterable`、`inputValue`、`searchDelay` | 多选默认开启搜索。用 inputValue 控制查询，用 onInputValueChange 观察输入。搜索延迟默认为 500 毫秒。 |
| `onValueChange`、`onChange` | 接收完整的新值。直接编辑时选择即提交，单选完成后收起菜单。 |
| `editMode`、`needConfirm`、`beforeCommit` | 默认直接编辑，也可以单击或双击进入编辑器。弹层多选默认需要确认，提交守卫可以拒绝提交。 |
| `size`、`variant`、`hint`、`line` | 设置直接编辑字段的尺寸、变体、浮动提示和底线。字段继承输入组的变体和尺寸。浮动提示需显式开启，已有表单标签时使用外部标签。 |
| `error`、`loadingMode`、`textAlign` | 错误状态默认继承表单校验结果。可用线形加载指示和文本对齐，也可通过 textColor、focusColor、blurColor 配置颜色。 |

## 实例与导出

字段的 ref 提供 focus、blur 和 refresh。面板的 ref 指向其根 div。根入口与组件子入口都导出 cascaderProps、cascaderPanelProps 及对应的 React 属性和实例类型。

[可复制的配送区域示例](./__demos__/CascaderDemo.zh-CN.tsx)

打开编辑弹层时，可以直接看到已选末级选项所在的列。浏览其他分支不会改变已提交的值。如果选项更新后，原先的末级节点变成了父节点，字段会按 `fallbackOption` 显示该路径；开启 `checkStrictly` 后可以直接选择并显示父节点。

## 异步选项

已有路径值可以先于选项到达。加载设备树后，字段按自定义字段名回显标签。按需加载时，调用 `done(children)` 添加子项，调用 `done()` 可重新请求。替换选项后，旧请求返回的子项不会进入新树。

[异步加载设备树](./__demos__/async-devices.zh-CN.tsx)

[按需加载、重试与过期回调](./__demos__/load-more.zh-CN.tsx)

在字段或独立面板上传入 `renderOption` 可以自定义选项内容。回调接收标准化选项，可读取原始记录和完整路径。搜索结果默认显示格式化路径，开启 `searchOptionOnlyLabel` 后会使用同一份自定义内容。 在搜索结果中，可以通过自定义按钮执行查看详情等操作。点击该按钮会保留原选值。点击结果文字或多选框可选择该项。

[在自定义按钮上打开级联菜单](./__demos__/CascaderInlineMenu.zh-CN.tsx)

## 输入法搜索

输入法组词结束后才发布搜索词并执行远程搜索。[查看完整示例](./__demos__/SearchComposition.zh-CN.tsx)
