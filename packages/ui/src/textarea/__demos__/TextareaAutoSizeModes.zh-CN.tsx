import { Fragment, useState } from "react";
export default function TextareaAutoSizeModes() {
  const [content, setContent] = useState("第一行"),
    [bounded, setBounded] = useState("第一行\n第二行"),
    [maxRows, setMaxRows] = useState(5);
  return (
    <CSpace direction="column" size="lg" block>
      <CTextarea defaultValue="原生三行" rows={3} aria-label="原生行数" />
      <CTextarea
        value={content}
        onValueChange={(next) => setContent(next ?? "")}
        autoSize
        placeholder="随内容增高"
      />
      <CSpace wrap>
        <CButton onClick={() => setBounded("一\n二\n三\n四\n五\n六")}>
          填入六行
        </CButton>
        <CButton onClick={() => setMaxRows((n) => (n === 5 ? 2 : 5))}>
          切换行数上限 {maxRows}
        </CButton>
      </CSpace>
      {(["border-box", "content-box"] as const).map((box) => (
        <Fragment key={box}>
          <p>
            {box} · 2–{maxRows} 行
          </p>
          <CTextarea
            className={"textarea-autosize-" + box}
            value={bounded}
            onValueChange={(next) => setBounded(next ?? "")}
            autoSize={{ minRows: 2, maxRows }}
            aria-label={"限制行数：" + box}
          />
        </Fragment>
      ))}
      <style>{`.textarea-autosize-border-box,.textarea-autosize-content-box{line-height:20px;padding:4px;border-style:solid;border-width:1px 2px 3px 4px}.textarea-autosize-border-box{box-sizing:border-box}.textarea-autosize-content-box{box-sizing:content-box}`}</style>
    </CSpace>
  );
}
