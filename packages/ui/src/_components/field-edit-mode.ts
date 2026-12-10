export const fieldEditModeProp = { type: String, default: undefined, validator: (mode: string) => ["direct", "click", "dblclick"].includes(mode) } as const;
