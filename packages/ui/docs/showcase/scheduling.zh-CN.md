`Scheduler` 用于多视图日历排班与资源调度，统一建模人员、工位、特种设备与会议室的占用区间、并发容量及维护窗口。

## 1. 拖拽改期、边缘拉伸与键盘 Esc 无损取消

1. 拖动日程块，观察实时落点预览与预计起止时间。
2. 拉伸日程上下边缘，体验时间步长吸附。
3. 拖动过程中按 `Escape` 取消，核对已提交日程数据保持原状不变。

<demo src="../src/scheduler/__demos__/SchedulerDragFeedback.zh-CN.tsx"></demo>

## 2. 人员与设备的统一资源模型

在同一资源时间线中表达设备排期、联合占用与停机维护时段，业务扩展字段通过 `metadata` 与自定义渲染插槽无侵入接入：

<demo src="../src/scheduler/__demos__/SchedulerEquipment.zh-CN.tsx"></demo>

继续阅读：[Scheduler 日程调度](doc:components/scheduler) · [巡检计划与排期场景模板](doc:practices/schedule)

[返回特色与场景总览](doc:showcase) · [下一站：逐组件对照 →](doc:showcase/components)
