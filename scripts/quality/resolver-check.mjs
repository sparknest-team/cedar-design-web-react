import assert from "node:assert/strict";
import { CedarResolver } from "../../packages/resolver/index.cjs";

const resolve = CedarResolver();
const select = "@cedar-design/ui-react/select";
assert.deepEqual(resolve("CSelect"), {
  as: "CSelect", name: "_SelectComponent", from: select, sideEffects: [select + "/style"],
});
assert.deepEqual(resolve("COption").sideEffects, [select + "/style"]);
assert.equal(resolve("CMessage").name, "_MessageComponent");
assert.equal(resolve("CIconSearch").from, "@cedar-design/icons-react/icon-search");
assert.equal(resolve("CNotAPublicComponent"), undefined);
assert.equal(CedarResolver({ importStyle: false })("CSelect").sideEffects, undefined);
