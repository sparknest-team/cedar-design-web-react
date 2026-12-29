在表单提交、分块刷新与浮层关闭确认中，恰当的等待反馈应当**保持原有几何尺寸不跳动、保留用户输入内容，并在校验拒绝时允许原地重试**。

## 1. 字段外壳的默认指示器与底线加载态（`loadingMode`）

切换 `FieldDecorator` 的常规旋转指示器（`default`）与底部流光进度线（`line`），观察字段在等待期间如何保持输入高度与文本内容稳定：

<demo src="../src/field-decorator/__demos__/FieldDecoratorLoading.zh-CN.tsx"></demo>

## 2. 局部内容区域遮罩加载（`Loading` / `LoadingOverlay`）

为卡片、列表或仪表盘区域叠加局部等待遮罩，不阻塞页面其余功能区的正常浏览与操作：

<demo src="../src/loading/__demos__/OverlayDemo.zh-CN.tsx"></demo>

## 3. 抽屉异步关闭守卫（`Drawer` `beforeClose`）

在抽屉关闭或提交时执行异步校验：等待期间自动展示按钮加载态，校验不通过时阻止关闭并保留抽屉内的草稿供继续修改：

<demo src="../src/drawer/__demos__/Guard.zh-CN.tsx"></demo>

## 4. 轻量气泡二次确认守卫（`Popconfirm` `beforeClose`）

对行内高风险操作使用 `Popconfirm` 异步确认守卫，确认请求完成前保持气泡定位并在失败时支持直接重试：

<demo src="../src/popconfirm/__demos__/PopconfirmGuard.zh-CN.tsx"></demo>

继续阅读：[Loading 加载中](doc:components/loading) · [FieldDecorator 字段外壳](doc:components/field-decorator) · [Drawer 抽屉](doc:components/drawer) · [Popconfirm 气泡确认框](doc:components/popconfirm)

[返回特色与场景总览](doc:showcase) · [下一站：数据工作台 →](doc:showcase/data-workbench)
