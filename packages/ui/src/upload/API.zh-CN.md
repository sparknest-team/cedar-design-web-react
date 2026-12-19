## Upload API

从 `@cedar-design/ui-react/upload` 导入 `Upload`、`UploadProps`、`UploadInstance`、`useUploader` 及相关公开类型（`UploadFileItem`、`UploadStatus`、`UploadListType`、`UploadImageFit`、`UploadResolveType`、`UploadRejectedFile`、`UploadRequestOptions`、`UploadCustomRequest`、`UploadUseUploaderOptions` 等）。样式入口为 `@cedar-design/ui-react/upload/style`。

`useUploader(options: UploadUseUploaderOptions)` 同时作为无 UI 上传队列与传输控制 Hook 导出。

### 文件选择与队列校验属性

受控附件保留原 `uid` 并换入新的 `File` 或 `URL` 时，可以独立请求删除，上一份附件的 `beforeRemove` 确认结果不会影响当前附件。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `UploadFileItem[] \| null` | `-` | 受控文件队列数组；每项具备稳定 `uid`、`status` 和 `percent`。 |
| `defaultValue` | `UploadFileItem[]` | `[]` | 非受控模式下的初始文件队列数组。 |
| `accept` | `string` | `-` | 允许接收的文件类型（MIME 类型或文件扩展名列表）。 |
| `multiple` | `boolean` | `false` | 是否支持一次选择多个文件。 |
| `directory` | `boolean` | `false` | 是否开启文件夹目录选择模式。 |
| `capture` | `boolean \| 'user' \| 'environment'` | `-` | 移动设备媒体捕获属性（`UploadCapture`）。 |
| `draggable` | `boolean` | `false` | 是否支持拖拽文件到触发区上传；指针在同一拖放区子元素间移动时保留 `dragOver` 状态，入口不可用时自动清除，嵌套场景由指针下最近的可用拖放区接收文件。 |
| `reupload` | `boolean` | `false` | 是否支持重新选择文件替换已有队列项。 |
| `maxFiles` | `number` | `-` | 最大文件数量限制；超出部分会触发 `onExceed` 与 `onRejected`（原因为 `'max-files'`）。 |
| `maxFileSize` | `number` | `-` | 单个文件最大字节数限制（单位为字节）。 |
| `maxTotalSize` | `number` | `-` | 队列文件总字节数上限（单位为字节）。 |
| `beforeAdd` | `(files: File[]) => File[] \| Promise<File[]>` | `-` | 批量入队前拦截钩子，可过滤、排序或替换待添加的 `File` 数组。 |
| `beforeRead` | `(file: File) => boolean \| File \| Promise<boolean \| File>` | `-` | 单文件读取前拦截钩子（`UploadBeforeRead`），返回 `false` 拒绝读取，或返回新的 `File` 替换待处理文件。 |
| `beforeUpload` | `(file: UploadFileItem) => boolean \| File \| Blob \| Promise<boolean \| File \| Blob>` | `-` | 发送请求前拦截钩子（`UploadBeforeUpload`），返回 `false` 阻止上传，或返回新 `File` / `Blob` 作为实际发送体。 |
| `beforeRemove` | `(file: UploadFileItem, fileList: UploadFileItem[]) => boolean \| Promise<boolean>` | `-` | 移除文件前确认钩子（`UploadBeforeRemove`），返回 `false` 或拒绝的 `Promise` 取消移除。 |
| `requestChoose` | `(chooseFile: () => Promise<void>, event: Event) => void \| Promise<void>` | `-` | 拦截触发区点击打开文件选择器的过程（`UploadRequestChoose`），按需手动调用 `chooseFile()`。 |

### 上传传输、预览与字段编辑属性

所选文件的 `onRead` 通知全部发出后才开始自动提交。上传过程中若组件切换为 `disabled` 或 `readOnly`，已开始的请求仍会更新队列，但锁定期间不触发 `onProgress`、`onSuccess` 和 `onError`。禁用状态下会取消下载链接的激活，而只读状态下仍可下载文件。已接受的文件或仍打开的预览引用本地对象地址（`object-url`）时，该地址保持可用。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `autoUpload` | `boolean` | `true` | 文件完成读取并触发 `onRead` 后是否自动开始上传提交。 |
| `action` | `string` | `-` | 默认 XHR 上传请求的目标 URL。 |
| `method` | `string` | `'post'` | 默认上传请求的 HTTP 方法。 |
| `name` | `string \| ((file: UploadFileItem) => string)` | `'file'` | 上传表单中的文件字段名称，支持按文件动态生成。 |
| `headers` | `UploadHeaders` | `-` | 自定义请求头对象，或按 `UploadFileItem` 返回（含异步返回）请求头的函数。 |
| `data` | `UploadData` | `-` | 附加表单字段对象，或按 `UploadFileItem` 返回（含异步返回）附加数据的函数。 |
| `withCredentials` | `boolean` | `false` | 默认 XHR 请求是否携带跨域凭据（Cookie）。 |
| `isSuccessResponse` | `(xhr: XMLHttpRequest, file: UploadFileItem) => boolean` | `-` | 自定义判断默认 XHR 响应是否成功的校验函数（`UploadIsSuccessResponse`）。 |
| `customRequest` | `(options: UploadRequestOptions) => UploadRequest \| Promise<UploadRequest \| void> \| void` | `-` | 自定义上传传输实现（`UploadCustomRequest`），可返回带 `abort()` 的句柄；若 `abort()` 同步替换受控队列里的文件，旧取消或删除操作会保留替换后的文件；仅有 URL 的条目更换 URL 时旧请求会自动取消并忽略迟到回调。 |
| `resolveType` | `'file' \| 'data-url' \| 'object-url'` | `'object-url'` | 读取本地文件生成预览地址的方式（`UploadResolveType`）。 |
| `createThumbnailUrl` | `(options: UploadThumbnailOptions) => string \| Promise<string \| undefined> \| undefined` | `-` | 自定义缩略图地址生成函数（`UploadCreateThumbnailUrl`）。 |
| `listType` | `'text' \| 'picture' \| 'picture-card'` | `'text'` | 文件列表展示形态（`UploadListType`）。 |
| `imageFit` | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` | 缩略图填充适应方式（`UploadImageFit`）。 |
| `triggerPosition` | `'before' \| 'after'` | `'after'` | 上传触发器相对于文件列表的排列位置（`UploadTriggerPosition`）。 |
| `initialTriggerInteractive` | `boolean` | `false` | 首屏水合前是否为默认触发控件预先启用交互属性。 |
| `preview` | `boolean` | `true` | 是否启用内置图片与视频预览能力。 |
| `showFileList` | `boolean` | `true` | 是否展示文件队列列表。 |
| `showUploadButton` | `boolean` | `true` | 是否展示上传触发按钮。 |
| `showCancelButton` | `boolean` | `true` | 上传中条目是否展示取消按钮。 |
| `showRemoveButton` | `boolean` | `true` | 列表条目是否展示删除按钮。 |
| `showRetryButton` | `boolean` | `true` | 上传失败条目是否展示重试按钮。 |
| `showPreviewButton` | `boolean` | `true` | 可预览条目是否展示预览按钮。 |
| `showDownloadButton` | `boolean` | `false` | 已具 `url` 的条目是否展示下载链接按钮。 |
| `disabled` | `boolean` | `-` | 是否禁用上传与下载交互（默认继承表单 `disabled`）。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `readOnly` | `boolean` | `-` | 是否只读（禁止增删改上传，仍可预览与下载；默认继承表单 `readOnly`）。 |
| `elevation` | `boolean \| number` | `false` | 卡片或触发区的阴影层级（`true` 或 `0`–`24`）。 |
| `ripple` | `boolean` | `true` | 默认触发控件点击时是否启用水波纹反馈。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 编辑模式：`'direct'` 直接原地编辑；`'click'` 或 `'dblclick'` 在弹层中编辑草稿。取消延迟编辑后，同批到达的选文件、接收文件、移除和上传操作不会执行；父组件保持受控编辑器打开时后续仍可操作。 |
| `open` | `boolean` | `-` | 弹层编辑模式或预览抽屉关联的受控打开状态。 |
| `defaultOpen` | `boolean` | `false` | 弹层编辑模式下的初始打开状态。 |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | 弹层编辑模式的打开触发区域。 |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | 弹层编辑器与视频预览抽屉的挂载容器；传 `false` 时就地挂载。 |
| `placeholder` | `string` | `-` | 弹层编辑触发器为空时的占位文本。 |
| `beforeCommit` | `CommitGuard<UploadFileItem[] \| null>` | `-` | 弹层编辑确认提交守卫。 |
| `clearable` | `boolean` | `false` | 弹层编辑面板内是否显示清空动作按钮。 |
| `emptyValue` | `UploadFileItem[] \| null \| (() => UploadFileItem[] \| null)` | `-` | 弹层编辑执行清空时生成的目标值（默认清空为 `[]`）。 |
| `emptyValues` | `readonly unknown[]` | `-` | 自定义字段判空值集合。 |
| `emptyText` | `string` | `'-'` | 只读展示态（`readPretty`）或弹层摘要为空时的文案。 |
| `readPretty` | `boolean` | `-` | 是否启用阅读态文件摘要展示（默认继承表单 `readPretty`）。 |
| `className` | `string` | `-` | 根容器附加类名。 |
| `style` | `CSSProperties` | `-` | 根容器内联样式。 |

### Upload 渲染属性

上传触发区内的原生点击会请求打开文件选择器；若自定义触发内容通过 Portal 渲染在触发区 DOM 之外，可主动调用作用域参数中的 `chooseFile()` 打开选择器。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderTrigger` | `(scope: UploadTriggerSlotProps) => ReactNode` | 自定义文件选择触发器；`scope` 提供 `{ chooseFile, dragOver, disabled, describedBy }`。 |
| `renderItem` | `(scope: UploadItemSlotProps) => ReactNode` | 自定义文件列表项渲染；`scope` 提供 `{ file, index, remove, retry, abort, replace }`。 |
| `renderRemoveButton` | `(scope: UploadItemSlotProps) => ReactNode` | 自定义列表项中的移除按钮节点。 |
| `renderRead` | `(scope: { value: UploadFileItem[] \| null; text: string }) => ReactNode` | 自定义只读展示态（`readPretty`）的文件摘要内容。 |

### Upload 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(files: UploadFileItem[] \| null) => void` | 文件队列提议或提交更新时触发；若在 `onValueChange` 中同步重试同一文件，旧请求尚未发出的完成通知会被新请求取代并停止。 |
| `onChange` | `(files: UploadFileItem[] \| null, changed?: UploadFileItem) => void` | 文件队列变化时触发，第二个参数可选携带本次发生变化的队列项。 |
| `onRead` | `(file: UploadFileItem) => void` | 单个文件完成读取准备（状态进入 `'ready'`）时触发。 |
| `onRejected` | `(files: UploadRejectedFile[]) => void` | 文件因类型、数量、大小或前置钩子被拒绝时触发，每项包含 `file`、`reason`（`UploadRejectedReason`）与可选 `message`。 |
| `onExceed` | `(files: File[], current: UploadFileItem[]) => void` | 所选文件超出 `maxFiles` 数量限制时触发，接收超量文件数组与当前队列。 |
| `onProgress` | `(file: UploadFileItem, event: UploadProgressEvent) => void` | 上传进度更新时触发，携带当前队列项的最新元数据与进度百分比。 |
| `onSuccess` | `(file: UploadFileItem) => void` | 单个文件上传成功时触发，携带含 `response` 等最新元数据的队列项。 |
| `onError` | `(file: UploadFileItem) => void` | 单个文件上传失败时触发，携带含 `error` 等最新元数据的队列项。 |
| `onReplace` | `(file: UploadFileItem, previous: UploadFileItem) => void` | 通过替换操作更新已有队列项后触发，接收新文件项与被替换的原文件项。 |
| `onRemove` | `(file: UploadFileItem) => void` | 文件通过 `beforeRemove` 校验并从队列移除后触发。 |
| `onPreview` | `(file: UploadFileItem, event: UploadPreviewEvent) => void` | 点击预览或调用 `preview()` 时触发；在回调中调用 `event.preventDefault()` 可阻止默认预览并自行接管。 |
| `onOpenChange` | `(open: boolean) => void` | 弹层编辑面板打开/关闭状态请求变化时触发。 |

### Upload 实例方法

通过 `ref` 获取 `UploadInstance`（别名 `UploadExpose`）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `chooseFile` | `() => Promise<void>` | 主动打开系统文件选择器以添加文件。 |
| `submit` | `(file?: UploadFileItem) => Promise<void>` | 手动提交指定待上传文件；省略 `file` 时提交队列中全部处于待上传状态的文件。 |
| `retry` | `(file: UploadFileItem) => Promise<void>` | 重新提交指定的失败或已取消文件。 |
| `abort` | `(file?: UploadFileItem) => void` | 取消指定文件的上传请求；不传 `file` 时取消所有正在上传的请求，并阻止当前队列中尚未发出的自动上传（尚未开始上传的文件保留原状态，之后可手动 `submit`）。 |
| `remove` | `(file: UploadFileItem) => Promise<void>` | 经过 `beforeRemove` 校验后移除指定队列文件。 |
| `replace` | `(file: UploadFileItem, replacement?: File) => Promise<void>` | 用给定的 `replacement` 文件直接替换目标队列项，或省略 `replacement` 打开文件选择器进行替换。 |
| `reset` | `() => void` | 终止活动请求与待决钩子，并将文件队列重置为初始状态。 |
| `clearSuccess` | `() => void` | 清除队列中所有状态为 `'success'` 的文件项。 |
| `clearError` | `() => void` | 清除队列中所有状态为 `'error'` 的文件项。 |
| `getFiles` | `(status?: UploadStatus) => UploadFileItem[]` | 获取当前队列文件副本列表，支持传入 `UploadStatus` 按状态筛选。 |
| `preview` | `(file: UploadFileItem) => void` | 打开指定文件的预览（也可传入列表外的图片或视频文件项单独打开预览）。 |
| `closePreview` | `() => void` | 关闭当前已打开的内置图片或视频预览并释放预览持有的对象地址租约。 |

### UploadFileItem 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `uid` | `string` | `-` | 队列项稳定唯一标识。 |
| `status` | `'ready' \| 'reading' \| 'uploading' \| 'success' \| 'error' \| 'canceled' \| 'removed'` | `-` | 文件当前上传生命周期状态（`UploadStatus`）。 |
| `percent` | `number` | `-` | 上传进度百分比（`0`–`100`）。 |
| `name` | `string` | `-` | 文件名。 |
| `size` | `number` | `-` | 文件字节大小。 |
| `type` | `string` | `-` | 文件 MIME 类型。 |
| `file` | `File` | `-` | 关联的本地原生 `File` 对象。 |
| `url` | `string` | `-` | 文件远程地址或本地解析预览地址。 |
| `thumbnailUrl` | `string` | `-` | 缩略图地址。 |
| `duration` | `number` | `-` | 视频文件的时长（秒；未知时长时省略）。 |
| `fit` | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `-` | 单项覆盖的图片填充方式（`UploadImageFit`）。 |
| `response` | `unknown` | `-` | 上传成功后的服务端或自定义请求响应数据。 |
| `error` | `unknown` | `-` | 上传失败时的错误对象或原因。 |
