import { useState } from "react";

const people = [{ value: "xiaoming", label: "小明" }];

export default function MentionDemo() {
  const [content, setContent] = useState<string | null>("请联系 @[shuai.meng] 跟进");
  const [fallbackContent, setFallbackContent] = useState<string | null>("");
  const [names, setNames] = useState<Record<string, string>>({
    "shuai.meng": "孟帅",
    xiaoming: "小明",
  });

  const fallbackOption = (value: string | number | boolean) => ({
    label: names[String(value)] ?? String(value),
  });

  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <p>输入 @ 选择人员；在提及旁按 Backspace 可整体删除。</p>
      <CMention
        value={content}
        onValueChange={setContent}
        atomic
        type="textarea"
        options={people}
        fallbackOption={fallbackOption}
        aria-label="原子提及"
      />
      <div>
        <CButton
          onClick={() =>
            setNames((prev) => ({ ...prev, "shuai.meng": "孟帅（已更新）" }))
          }
        >
          模拟更新姓名
        </CButton>
      </div>
      <pre>{content}</pre>
      <p>无候选项时输入 @xiaoming 并按回车，通过 fallback 解析姓名。</p>
      <CMention
        value={fallbackContent}
        onValueChange={setFallbackContent}
        atomic
        options={[]}
        fallbackOption={fallbackOption}
        aria-label="仅回退"
      />
      <pre>{fallbackContent}</pre>
    </CSpace>
  );
}
