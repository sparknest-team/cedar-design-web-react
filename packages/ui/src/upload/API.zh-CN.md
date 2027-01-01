## API

从 `@cedar-design/ui-react/upload` 导入 `Upload`、`UploadProps`、`UploadInstance`、`useUploader` 及相关公开类型（`UploadFileItem`、`UploadStatus`、`UploadRejectedFile`、`UploadTriggerSlotProps`、`UploadItemSlotProps` 等）。样式入口为 `@cedar-design/ui-react/upload/style`。

`useUploader(options)` 同时作为无 UI 上传队列与传输控制 Hook 导出。

### Upload Props

受控附件保留原 `uid` 并换入新的 `File` 或 `URL` 时，可以独立请求删除，上一份附件的 `beforeRemove` 确认结果不会影响当前附件。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控文件队列数组；每项具备稳定 `uid`、`status` 和 `percent`。 | `UploadFileItem[] \| null` | `-` |
| `defaultValue` | 非受控模式下的初始文件队列数组。 | `UploadFileItem[]` | `[]` |
| `accept` | 允许接收的文件类型（MIME 类型或文件扩展名列表）。 | `string` | `-` |
| `multiple` | 是否支持一次选择多个文件。 | `boolean` | `false` |
| `directory` | 是否开启文件夹目录选择模式。 | `boolean` | `false` |
| `capture` | 移动设备媒体捕获属性。 | `boolean \| 'user' \| 'environment'` | `-` |
| `draggable` | 是否支持拖拽文件到触发区上传；指针在同一拖放区子元素间移动时保留 `dragOver` 状态，入口不可用时自动清除，嵌套场景由指针下最近的可用拖放区接收文件。 | `boolean` | `false` |
| `reupload` | 是否支持重新选择文件替换已有队列项。 | `boolean` | `false` |
| `maxFiles` | 最大文件数量限制；超出部分会触发 `onExceed` 与 `onRejected`（原因为 `'max-files'`）。 | `number` | `-` |
| `maxFileSize` | 单个文件最大字节数限制（单位为字节）。 | `number` | `-` |
| `maxTotalSize` | 队列文件总字节数上限（单位为字节）。 | `number` | `-` |
| `beforeAdd` | 批量入队前拦截钩子，可过滤、排序或替换待添加的 `File` 数组。 | `(files: File[]) => File[] \| Promise<File[]>` | `-` |
| `beforeRead` | 单文件读取前拦截钩子，返回 `false` 拒绝读取，或返回新的 `File` 替换待处理文件。 | `(file: File) => boolean \| File \| Promise<boolean \| File>` | `-` |
| `beforeUpload` | 发送请求前拦截钩子，返回 `false` 阻止上传，或返回新 `File` / `Blob` 作为实际发送体。 | `(file: UploadFileItem) => boolean \| File \| Blob \| Promise<boolean \| File \| Blob>` | `-` |
| `beforeRemove` | 移除文件前确认钩子，返回 `false` 或拒绝的 `Promise` 取消移除。 | `(file: UploadFileItem, fileList: UploadFileItem[]) => boolean \| Promise<boolean>` | `-` |
| `beforePreview` | 打开预览前的前置异步守卫，接收 `(file, { url })`；等待 `Promise` 期间自动展示忙碌态与防重锁，返回 `false` 或拒绝时中止内置预览且不触发 `onPreview`（便于鉴权拦截或自定义路由/PDF/Office 预览器接管）。 | `(file: UploadFileItem, context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | `-` |
| `beforeDownload` | 点击下载按钮或图片预览组工具栏下载前的前置异步守卫，接收 `(file, { url })`；等待期间自动禁用该项下载按钮防重，返回 `false` 或拒绝时中止内置 `<a>` 下载且不触发 `onDownload`（便于自定义 `fetch` Blob / JSBridge 下载接管）。 | `(file: UploadFileItem, context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | `-` |
| `beforeChoose` | 唤起系统文件选择器前的前置异步守卫；等待 `Promise` 期间展示忙碌态与防重锁，返回 `false` 或拒绝时中止打开系统文件选择器。 | `(event: Event) => boolean \| void \| Promise<boolean \| void>` | `-` |

所选文件的 `onRead` 通知全部发出后才开始自动提交。上传过程中若组件切换为 `disabled` 或 `readOnly`，已开始的请求仍会更新队列，但锁定期间不触发 `onProgress`、`onSuccess` 和 `onError`。禁用状态下会取消下载链接的激活，而只读状态下仍可下载文件。已接受的文件或仍打开的预览引用本地对象地址（`object-url`）时，该地址保持可用。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `autoUpload` | 配置 `request` 时，文件完成读取并触发 `onRead` 后是否自动开始上传提交。 | `boolean` | `true` |
| `request` | 托管异步上传请求执行器，接收 `(file, { signal, onProgress })` 并返回 `Promise`。组件内部自动管理 `AbortController`（取消、移除、替换、`reset()`、`Activity` 隐藏或卸载时自动 `abort()`），resolve 时自动推进至 `status: 'success'`（若返回对象含非空 `url` / `thumbnailUrl` 自动合并回文件项），非中止态 reject 时自动推进至 `status: 'error'`；未传 `request` 时文件保持 `'ready'` 状态。 | `(file: UploadFileItem, context: { signal: AbortSignal; onProgress: (percent: number, event?: ProgressEvent) => void }) => Promise<{ url?: string; thumbnailUrl?: string; [key: string]: unknown } \| void>` | `-` |
| `resolveType` | 读取本地文件生成预览地址的方式。 | `'file' \| 'data-url' \| 'object-url'` | `'object-url'` |
| `createThumbnailUrl` | 自定义本地文件缩略图地址生成函数。 | `(options: UploadThumbnailOptions) => string \| Promise<string \| undefined> \| undefined` | `-` |
| `resolveUrl` | 私有对象存储（OSS / S3 / MinIO 临时签名或仅存 `fileKey`）动态解析/刷新地址的纯函数属性，接收 `(file, { action })`（`action` 区分 `'thumbnail' \| 'preview' \| 'download'`），保持受控 `UploadFileItem.url` / `thumbnailUrl` 为纯字符串。 | `(file: UploadFileItem, context: { action: 'thumbnail' \| 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | `-` |
| `listType` | 文件列表展示形态。 | `'text' \| 'picture' \| 'picture-card'` | `'text'` |
| `imageFit` | 缩略图填充适应方式。 | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` |
| `triggerPosition` | 上传触发器相对于文件列表的排列位置。 | `'before' \| 'after'` | `'after'` |
| `initialTriggerInteractive` | 首屏水合前是否为默认触发控件预先启用交互属性。 | `boolean` | `false` |
| `isImage` | 自定义判定文件是否为图片（用于缩略图渲染与 `ImagePreviewGroup` 分流）；低于单项 `file.isImage`，高于内置扩展名/MIME 推断。 | `boolean \| ((file: UploadFileItem) => boolean)` | `-` |
| `preview` | 是否启用内置图片与视频预览能力。 | `boolean` | `true` |
| `previewProps` | 透传给内置图片预览组 `ImagePreviewGroup` 的配置属性（如 `actionsLayout`、`loop`、`defaultScale` 等）。 | `Partial<ImagePreviewGroupProps>` | `-` |
| `showFileList` | 是否展示文件队列列表。 | `boolean` | `true` |
| `showUploadButton` | 是否展示上传触发按钮。 | `boolean` | `true` |
| `showCancelButton` | 上传中条目是否展示取消按钮。 | `boolean` | `true` |
| `showRemoveButton` | 列表条目是否展示删除按钮。 | `boolean` | `true` |
| `showRetryButton` | 上传失败条目是否展示重试按钮。 | `boolean` | `true` |
| `showPreviewButton` | 可预览条目（具备 `url` / `thumbnailUrl`，或已就绪且配置了 `resolveUrl` / `beforePreview` / `onPreview`）是否展示预览按钮。 | `boolean` | `true` |
| `showDownloadButton` | 可下载条目（具备 `url`，或已就绪且配置了 `resolveUrl` / `beforeDownload`）是否展示下载操作控件。 | `boolean` | `false` |
| `disabled` | 是否禁用上传与下载交互（默认继承表单 `disabled`）。 | `boolean` | `-` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | 是否只读（禁止增删改上传，仍可预览与下载；默认继承表单 `readOnly`）。 | `boolean` | `-` |
| `elevation` | 卡片或触发区的阴影层级（`true` 或 `0`–`24`）。 | `boolean \| number` | `false` |
| `ripple` | 默认触发控件点击时是否启用水波纹反馈。 | `boolean` | `true` |
| `editMode` | 编辑模式：`'direct'` 直接原地编辑；`'click'` 或 `'dblclick'` 在弹层中编辑草稿。取消延迟编辑后，同批到达的选文件、接收文件、移除和上传操作不会执行；父组件保持受控编辑器打开时后续仍可操作。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 弹层编辑模式或预览抽屉关联的受控打开状态。 | `boolean` | `-` |
| `defaultOpen` | 弹层编辑模式下的初始打开状态。 | `boolean` | `false` |
| `openTriggerTarget` | 弹层编辑模式的打开触发区域。 | `'field' \| 'icon'` | `'field'` |
| `popupContainer` | 弹层编辑器与视频预览抽屉的挂载容器；传 `false` 时就地挂载。 | `string \| HTMLElement \| false` | `-` |
| `placeholder` | 弹层编辑触发器为空时的占位文本。 | `string` | `-` |
| `beforeCommit` | 弹层编辑确认提交守卫。 | `CommitGuard<UploadFileItem[] \| null>` | `-` |
| `clearable` | 弹层编辑面板内是否显示清空动作按钮。 | `boolean` | `false` |
| `emptyValue` | 弹层编辑执行清空时生成的目标值（默认清空为 `[]`）。 | `UploadFileItem[] \| null \| (() => UploadFileItem[] \| null)` | `-` |
| `emptyValues` | 自定义字段判空值集合。 | `readonly unknown[]` | `-` |
| `emptyText` | 只读展示态（`readPretty`）或弹层摘要为空时的文案。 | `string` | `'-'` |
| `readPretty` | 是否启用阅读态文件摘要展示（默认继承表单 `readPretty`）。 | `boolean` | `-` |
| `className` | 根容器附加类名。 | `string` | `-` |
| `style` | 根容器内联样式。 | `CSSProperties` | `-` |

### Upload Slots

上传触发区内的原生点击会请求打开文件选择器；若自定义触发内容通过 Portal 渲染在触发区 DOM 之外，可主动调用作用域参数中的 `chooseFile()` 打开选择器。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderTrigger` | `(scope: UploadTriggerSlotProps) => ReactNode` | 自定义文件选择触发器；`scope` 提供 `{ chooseFile, dragOver, disabled, describedBy }`。 |
| `renderItem` | `(scope: UploadItemSlotProps) => ReactNode` | 自定义文件列表项渲染；`scope` 提供 `{ file, index, remove, retry, abort, replace }`。 |
| `renderRemoveButton` | `(scope: UploadItemSlotProps) => ReactNode` | 自定义列表项中的移除按钮节点。 |
| `renderRead` | `(scope: { value: UploadFileItem[] \| null; text: string }) => ReactNode` | 自定义只读展示态（`readPretty`）的文件摘要内容。 |

### Upload Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(files: UploadFileItem[] \| null, changed?: UploadFileItem) => void` | 文件队列变化时触发，第二个参数可选携带本次发生变化的队列项；若在 `onChange` 中同步重试同一文件，旧请求尚未发出的完成通知会被新请求取代并停止。 |
| `onRead` | `(file: UploadFileItem) => void` | 单个文件完成读取准备（状态进入 `'ready'`）时触发。 |
| `onRejected` | `(files: UploadRejectedFile[]) => void` | 文件因类型、数量、大小或前置钩子被拒绝时触发，每项包含 `file`、`reason`（`UploadRejectedReason`）与可选 `message`。 |
| `onExceed` | `(files: File[], current: UploadFileItem[]) => void` | 所选文件超出 `maxFiles` 数量限制时触发，接收超量文件数组与当前队列。 |
| `onProgress` | `(file: UploadFileItem, event: UploadProgressEvent) => void` | 上传进度更新时触发，携带当前队列项的最新元数据与进度百分比。 |
| `onSuccess` | `(file: UploadFileItem) => void` | 单个文件上传成功时触发，携带含 `response` 等最新元数据的队列项。 |
| `onError` | `(file: UploadFileItem) => void` | 单个文件上传失败时触发，携带含 `error` 等最新元数据的队列项。 |
| `onReplace` | `(file: UploadFileItem, previous: UploadFileItem) => void` | 通过替换操作更新已有队列项后触发，接收新文件项与被替换的原文件项。 |
| `onRemove` | `(file: UploadFileItem) => void` | 文件通过 `beforeRemove` 校验并从队列移除后触发。 |
| `onPreview` | `(file: UploadFileItem, event: UploadPreviewEvent) => void` | 通过 `resolveUrl` 与 `beforePreview` 校验后、打开内置预览前触发；`event.url` 携带解析后的实际预览地址，同步调用 `event.preventDefault()` 仍可阻止默认预览器（异步校验与自定义接管推荐使用 `beforePreview`）。 |
| `onDownload` | `(file: UploadFileItem, context: { url: string \| undefined }) => void` | 列表下载按钮或内置 `ImagePreviewGroup` 工具栏下载执行完成后的纯通知事件，携带 `{ url }` 专供无损下载埋点（`beforeDownload` 返回 `false` 或拒绝时不触发）。 |
| `onOpenChange` | `(open: boolean) => void` | 弹层编辑面板打开/关闭状态请求变化时触发。 |

### Upload Methods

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

### UploadFileItem Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `uid` | 队列项稳定唯一标识。 | `string` | `-` |
| `status` | 文件当前上传生命周期状态（`UploadStatus`）。 | `'ready' \| 'reading' \| 'uploading' \| 'success' \| 'error' \| 'canceled' \| 'removed'` | `-` |
| `percent` | 上传进度百分比（`0`–`100`）。 | `number` | `-` |
| `name` | 文件名。 | `string` | `-` |
| `size` | 文件字节大小。 | `number` | `-` |
| `type` | 文件 MIME 类型。 | `string` | `-` |
| `file` | 关联的本地原生 `File` 对象。 | `File` | `-` |
| `url` | 文件原图/源文件远程地址或本地解析预览地址（保持纯字符串；大图预览与下载优先使用 `url`，仅在 `url` 缺省时大图预览才回退 `thumbnailUrl`）。 | `string` | `-` |
| `thumbnailUrl` | 列表/卡片小图缩略图地址（保持纯字符串；`picture` / `picture-card` 缩略图及视频封面优先使用 `thumbnailUrl`，缺省时图片列表回退 `url`）。 | `string` | `-` |
| `duration` | 视频文件的时长（秒；未知时长时省略）。 | `number` | `-` |
| `isImage` | 显式声明该条目是否为图片（最高优先级，覆盖组件 `isImage` 与内置推断，适用于无后缀 ID / 二进制流地址）。 | `boolean` | `-` |
| `fit` | 单项覆盖的图片填充方式。 | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `-` |
| `response` | 上传成功后的服务端或自定义请求响应数据。 | `unknown` | `-` |
| `error` | 上传失败时的错误对象或原因。 | `unknown` | `-` |

## Types

```ts
import {
  Upload,
  useUploader,
  type UploadEmits,
  type UploadExpose,
  type UploadFileItem,
  type UploadInstance,
  type UploadItemSlotProps,
  type UploadPreviewEvent,
  type UploadProgressEvent,
  type UploadProps,
  type UploadRejectedFile,
  type UploadRejectedReason,
  type UploadSlots,
  type UploadStatus,
  type UploadStyleProps,
  type UploadThumbnailOptions,
  type UploadTriggerSlotProps,
} from '@cedar-design/ui-react'
```

## 私有存储签名（`resolveUrl`）与预览／下载守卫

- **图片识别优先级**：`file.isImage` > 组件 `isImage` > 内置推断（`thumbnailUrl`、`type: 'image/*'`、`data:image/` 或图片扩展名 > `.pdf` 等明确非图片 MIME/扩展名 > `picture` / `picture-card` 模式下无后缀纯 ID 条目默认按图片探测渲染，加载失败自动降级为文件占位符）。
- **按需解析与缓存**：无初始 URL 的图片挂载时自动请求 `action: 'thumbnail'`，预览大图地址在弹窗反复开关期间自动复用（403 加载失败自动单次重签）；非图片文件挂载零请求，仅在点击预览或下载时按需解析，且永不篡改受控 `UploadFileItem.url` / `thumbnailUrl`。
- **预览分流**：`beforePreview` 返回 `false` 或拒绝 `Promise` 可自定义接管（不触发 `onPreview`）；内置预览将图片送入 `ImagePreviewGroup`（支持 `previewProps`）、视频送入底部抽屉，PDF 等其他文件通过新标签页（`window.open`）打开。
- **跨域下载**：浏览器会忽略无 `Content-Disposition: attachment` 响应头的跨域 `<a download>`；跨域 OSS 或文件流下载请在 `beforeDownload` 中通过 `fetch` / `axios` 转 `Blob` 本地保存并返回 `false`（内置下载完成触发纯通知 `onDownload` 供无损埋点）。

## 覆盖附件和视频时长

`reupload`（默认 `false`）用于开启逐项替换操作，即使当前队列已达到 `maxFiles` 上限仍可替换单条附件。调用实例 `ref`（或 `renderItem` 作用域参数 `UploadItemSlotProps`）上的 `replace(file, replacement?: File): Promise<void>` 可打开单文件选择器或直接校验传入的 `File`，并遵循 `disabled`、`readOnly` 与（在内置替换按钮触发时的）`beforeChoose` 约束。替换流程会先执行类型、大小与读取校验（文件数量与总字节数计算均扣除被替换旧项），再调用 `beforeRemove`；用户取消选文件、校验不通过、守卫拒绝或目标条目已过期时均原样保留旧项。校验通过后会生成新 `uid` 在原位置原子提交队列更新，依次触发 `onReplace(next, previous)` 与 `onChange`，不会触发 `onRemove`，也不会主动删除远端服务器文件。受控父组件接纳新队列后，旧条目的在途传输回调即告失效；新条目若上传失败可继续通过 `retry()` 重试。

`UploadFileItem.duration?: number` 以秒为单位记录视频时长，列表与卡片角标格式化展示为 `mm:ss` 或 `h:mm:ss`（未知或非有限时长自动隐藏）。组件仅对本地选择的视频 `File` 自动探测元数据（最长等待 5 秒并及时释放临时媒体资源）；服务端回显的远端视频条目请由业务数据直接提供 `duration`。内置视频预览抽屉挂载至 `popupContainer`。

视频时长角标可通过以下公共 CSS 变量定制：`--c-upload-duration-background-color`（默认 `var(--c-sys-color-surface-tooltip)`）、`--c-upload-duration-color`（默认 `var(--c-sys-color-content-on-dark)`）、`--c-upload-duration-border-radius`（默认 `var(--c-sys-radius-sm)`）、`--c-upload-duration-padding`（默认 `var(--c-sys-space-1) var(--c-sys-space-2)`）与 `--c-upload-duration-font-size`（默认 `var(--c-sys-font-size-sm)`）。

### 异步操作反馈

`beforeChoose`、`beforeAdd`、`beforeRead`、`beforeUpload` 与 `beforeRemove` 异步等待期间，组件会展示忙碌反馈并标记 `aria-busy`；守卫拒绝、抛错或完成后自动恢复交互，等待期间针对同一目标的重复点击不会重复启动相同守卫。普通事件回调（如 `onChange`、`onProgress`）返回的 `Promise` 不参与忙碌状态计算；不同文件的守卫与传输保持并发，加载反馈汇总当前所有待决守卫任务。

无 UI Hook `useUploader()` 额外暴露只读布尔值 `guardPending`，用于汇总当前是否存在待决的 `before*` 守卫钩子（它不代表文件网络上传进度）。

处于 `disabled` 或 `readOnly` 状态时调用 `reset()` 不会执行重置，也不会清除尚未完成的守卫等待态。已被 `reset()`、React `Activity` 隐藏或组件卸载取消的 `beforeAdd` 任务若迟到抛错，不会再触发 `onRejected`（在组件切换为 `disabled` 或 `readOnly` 期间落定的异常同样不会触发 `onRejected`）。若在 `onRejected` 或 `onExceed` 回调中同步调用 `reset()`，当前批次已准备好的其余文件将不再入队提交；若在 `onChange` 或 `onRead` 回调中同步调用 `reset()`，该次已失效批次的后续通知也会立即停止。

在需要确认的延迟弹层编辑模式（`editMode="click"` / `"dblclick"`）下，本地文件准备或 `before*` 守卫尚未完成期间确认按钮保持不可提交，但用户随时可取消或关闭编辑弹层以放弃本次草稿。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-upload-action-size` | `var(--c-sys-control-touch-target)` | `height`, `width` |
| `--c-upload-color-active` | `var(--c-sys-color-action-primary)` | `accent-color`, `border-color` |
| `--c-upload-background-color` | `var(--c-sys-color-surface-default)` | `background` |
| `--c-upload-border-color` | `var(--c-sys-color-border-default)` | `border` |
| `--c-upload-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-upload-card-size` | `calc(var(--c-sys-control-height-md) * 2)` | `height`, `min-height`, `width` |
| `--c-upload-disabled-opacity` | `0.56` | `opacity` |
| `--c-upload-duration-background-color` | `var(--c-sys-color-surface-tooltip)` | `background` |
| `--c-upload-duration-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-upload-duration-font-size` | `var(--c-sys-font-size-sm)` | `font-size` |
| `--c-upload-duration-padding` | `var(--c-sys-space-1) var(--c-sys-space-2)` | `padding` |
| `--c-upload-duration-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-upload-error-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-upload-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-upload-gap` | `var(--c-sys-space-4)` | `gap` |
| `--c-upload-background-color-hover` | `var(--c-sys-color-state-hover)` | `background` |
| `--c-upload-item-min-height` | `var(--c-sys-control-height-md)` | `min-height` |
| `--c-upload-item-padding` | `var(--c-sys-space-4)` | `padding` |
| `--c-upload-progress-height` | `var(--c-sys-space-2)` | `height` |
| `--c-upload-secondary-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-upload-status-danger-color` | `var(--c-sys-color-status-danger)` | `background`, `border-color` |
| `--c-upload-status-info-color` | `var(--c-sys-color-status-info)` | `background`, `border-color` |
| `--c-upload-status-primary-color` | `var(--c-sys-color-action-primary)` | `background`, `border-color` |
| `--c-upload-status-secondary-color` | `var(--c-sys-color-content-secondary)` | `background`, `border-color` |
| `--c-upload-status-success-color` | `var(--c-sys-color-status-success)` | `background`, `border-color` |
| `--c-upload-status-tertiary-color` | `var(--c-sys-color-content-tertiary)` | `background`, `border-color` |
| `--c-upload-status-warning-color` | `var(--c-sys-color-status-warning)` | `background`, `border-color` |
| `--c-upload-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-upload-thumb-size` | `var(--c-sys-control-height-lg)` | `height`, `width` |
| `--c-upload-trigger-draggable-min-height` | `calc(var(--c-sys-control-height-md) * 2)` | `min-height` |
| `--c-upload-trigger-min-height` | `var(--c-sys-control-height-md)` | `min-height` |
| `--c-upload-trigger-padding-horizontal` | `var(--c-sys-space-6)` | `padding-inline` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-upload-action-size: var(--c-sys-control-touch-target);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
