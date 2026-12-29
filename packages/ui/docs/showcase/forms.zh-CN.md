业务表单既要保持跨字段外观几何统一，又要妥善衔接阅读态、编辑草稿、必填校验与保存失败恢复。Cedar 通过 `FieldDecorator` 字段外壳与 `Form` 的展示继承约定将这些能力组合在一起。

## 1. 完成一张带失败恢复的业务单

1. 保持任务名称为空并点击校验/预览，观察字段级必填反馈。
2. 填入演示数据进入预览核对，或返回继续修改。
3. 勾选“模拟下一次保存失败”后提交：失败时用户草稿完整保留，已提交记录不会被脏数据覆盖。
4. 取消失败模拟并重试提交，核对生成最终提交记录。

<demo src="../src/form/__demos__/InspectionTaskWorkflow.zh-CN.tsx"></demo>

## 2. 一组异构字段，统一尺寸与变体

切换五档尺寸与三种外观变体，观察 `Input`、`Select`、长标签多选与日期范围字段的高度、前后缀及清除图标对齐：

<demo src="../src/field-decorator/__demos__/ControlSizes.zh-CN.tsx"></demo>

## 3. 从阅读态平滑进入原位编辑

1. 切换 `click` 或 `dblclick` 编辑模式，点击或双击字段进入原位编辑。
2. 修改内容后按取消（或 `Escape`），核对已提交模型保持不变；再次修改并确认，核对模型更新。
3. 切换到 `readPretty` 纯阅读态，比较继承配置字段与单项覆盖字段的展示效果。

<demo src="../src/form/__demos__/FormFieldPresentation.zh-CN.tsx"></demo>

继续阅读：[Form 表单](doc:components/form) · [Input 输入框](doc:components/input) · [Select 下拉框](doc:components/select) · [空值与阅读空文案](doc:guide/empty-values)

[返回特色与场景总览](doc:showcase) · [下一站：主题与品牌 →](doc:showcase/themes)
