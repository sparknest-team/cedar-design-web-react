# Upload 上传

从 `@cedar-design/ui-react/upload` 导入 Upload，从 `@cedar-design/ui-react/upload/style` 导入样式。使用 `value` 和 `onChange` 管理受控清单，或使用 `defaultValue` 设置初始文件。

报销附件示例接受 PDF 和图片，最多选择三个文件。`autoUpload={false}` 允许先检查已选文件，再通过实例的 `submit` 提交。传入返回 `Promise` 的 `request(file, { signal, onProgress })` 执行器实现上传传输。通过 `readPretty` 切换为只显示文件名的清单。

异步的 `beforeChoose`、`beforeAdd`、`beforeRead`、`beforeUpload` 和 `beforeRemove` 执行期间，上传区域显示等待提示。若需要用户确认移除，可在 `beforeRemove` 返回 Promise，用户选择保留时让它返回 `false`。

设置 `editMode="click"` 或 `editMode="dblclick"` 打开附件编辑器，也可从 Form 继承编辑模式。确认前，新增、移除和清空仅更新草稿。文件准备或校验尚未结束时，确认按钮会禁用；取消会舍弃本次草稿。

列表缩略图优先使用每张图片的 `thumbnailUrl`（缺省回退 `url`），而图片预览组优先展示原图 `url`（缺省回退 `thumbnailUrl`）并透传 `previewProps`。私有存储或无后缀纯 ID 附件可通过 `resolveUrl(file, { action })` 按需换签与 403 单次刷新：`picture` / `picture-card` 下无后缀条目默认按图片探测（失败自动降级占位），`text` 列表或特殊流可通过 `file.isImage` / 组件 `isImage` 显式指定；PDF 等非图片默认在新标签页预览，跨域无 `Content-Disposition: attachment` 下载可在 `beforeDownload` 中拉取 `Blob` 并返回 `false` 接管，配合 `onPreview` / `onDownload` 无损埋点。

编辑器打开时，实例方法 `getFiles()` 读取草稿。编辑器关闭后，该方法读取已保存的附件。使用受控 `value` 时，父组件可以接受变更、调整文件名，也可以保留原清单。

可以在同一个 Upload 挂载期间保存实例方法。再次打开编辑器后，已保存的 `remove(file)` 会操作新的草稿。关闭时尚未完成的移除确认不会修改已保存的附件，也不会影响下一次打开的草稿。

开启自动上传时，可以在 `onRead(file)` 中调用实例的 `abort(file)`，让该文件暂缓发送。同批其他文件会继续上传。之后调用 `submit(file)` 即可单独发送保留的文件。

## 完整示例

- [报销附件](__demos__/UploadDemo.zh-CN.tsx)
- [编辑报销单据](__demos__/UploadEditorDemo.zh-CN.tsx)
- [移除收据前确认](__demos__/UploadGuardDemo.zh-CN.tsx)

## 剪贴板与受控上传

使用 `useUploader.addFiles()` 处理剪贴板里的文件，普通文本继续按原生方式粘贴。受控文件在父组件接纳后才自动上传；显式移除、重置或卸载可释放未接纳文件的本地预览地址。替换被接纳后才取消旧请求。 [查看双语预览](#components/upload)

## 隐藏与重试

React 19.2 的 `Activity` 隐藏上传区时中止进行中的请求。恢复显示后，中断的文件可重试。旧请求的结果不会覆盖新尝试；外部已经更新的文件状态会被保留。 [查看中英文示例](#components/upload)

## 选择和拖放文件

从文件选择器或拖放获取的文件先按 `accept` 筛选。`beforeAdd` 只收到通过筛选的文件。回调异步失败时，`onRejected` 同时报告原始文件类型拒绝和此次 `beforeAdd` 拒绝。使用 `addFiles` 提交的文件仍可在 `beforeAdd` 中转换，转换后的文件再按 `accept` 验证。 [报销附件示例](__demos__/UploadDemo.zh-CN.tsx)

查看[完整示例](EXAMPLES.zh-CN.md)，包括文件选择、替换、预览、受控队列和确认。

[API 参考](API.zh-CN.md)
