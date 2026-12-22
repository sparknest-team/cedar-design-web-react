import { ExampleChapters } from "./ComponentExamples";
import { ComponentApi } from "./ComponentApi";

export default function InputPage({english}: {english:boolean}) {
  return (
    <main id="input" className="ds-md-doc" lang={english ? "en-US" : "zh-CN"}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "Input" : "Input 输入框"}</h1>
      <ExampleChapters id="input" english={english} />
      <ComponentApi page="input" english={english} />
    </main>
  );
}
