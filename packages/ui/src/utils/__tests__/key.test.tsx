import { expect, it } from "vitest";
import { base64ToString, stringToBase64 } from "../index";

it("encodes UTF-8 and retains literal percent signs, byte order marks and nulls", () => {
  expect(stringToBase64("港口")).toBe("5riv5Y+j");
  const input = "\uFEFF50% / 港口 🚢\u0000";
  expect(base64ToString(stringToBase64(input))).toBe(input);
  expect(base64ToString(" 5riv\n5Y+j ")).toBe("港口");
});

it("accepts numbers, booleans and empty strings", () => {
  expect(stringToBase64(0)).toBe("MA==");
  expect(stringToBase64(false)).toBe("ZmFsc2U=");
  expect(stringToBase64("")).toBe("");
  expect(base64ToString("")).toBe("");
});

it("rejects malformed Base64, invalid UTF-8 and unpaired UTF-16 surrogates", () => {
  expect(() => base64ToString("%")).toThrow(expect.objectContaining({ name: "InvalidCharacterError" }));
  expect(() => base64ToString("/w==")).toThrow(URIError);
  expect(() => stringToBase64("\uD800")).toThrow(URIError);
});
