const entries = new Map(require("./registry.json"));

/** Resolve public JSX names without loading React or the UI runtime in the bundler. */
exports.CedarResolver = function CedarResolver({ importStyle = true } = {}) {
  return (identifier) => {
    const entry = entries.get(identifier);
    if (!entry) return;
    const [from, name, style] = entry;
    return { from, name, as: identifier, ...(importStyle && style ? { sideEffects: [style] } : {}) };
  };
};
