export function stringToBase64(value: string | number | boolean): string {
  const bytes = encodeURIComponent(value).replace(/%([0-9A-F]{2})/g,
    (_, hex: string) => String.fromCharCode(parseInt(hex, 16)));
  return btoa(bytes);
}

export function base64ToString(value: string): string {
  const encoded = Array.from(atob(value), byte =>
    "%" + byte.charCodeAt(0).toString(16).padStart(2, "0")).join("");
  return decodeURIComponent(encoded);
}
