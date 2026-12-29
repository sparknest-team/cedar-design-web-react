import type { ReactNode } from "react";

export function highlightCode(code: string, lang: string): ReactNode[] {
  const isStyle = /^(?:css|less|scss)$/i.test(lang);
  const tokenRegex = isStyle
    ? /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(--[\w-]+|[\w-]+(?=\s*:))|(\.[\w-]+)|(\b[\w-]+(?=\())|(\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|dvh|s|ms|%)?)|([{}();:,])/g
    : /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(\b(?:import|export|from|type|interface|extends|implements|const|let|var|function|return|async|await|readonly|keyof|typeof|as|in|of|if|else|for|while|switch|case|default|new|class|void|null|undefined|never|unknown|any|boolean|string|number|object|bigint|symbol)\b)|(\b(?:true|false|\d+(?:\.\d+)?)\b)|(\b[A-Z][A-Za-z0-9_]*\b)|(\b[a-z_$][\w$]*(?=\s*\())|([{}()[\].,:;])|(=>|===|!==|==|!=|<=|>=|[=|+*/<>?&!-])/g;

  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(code.slice(lastIndex, match.index));
    }
    let tokenClass = "dsr-token-punctuation";
    if (isStyle) {
      if (match[1]) tokenClass = "dsr-token-comment";
      else if (match[2]) tokenClass = "dsr-token-string";
      else if (match[3]) tokenClass = "dsr-token-property";
      else if (match[4]) tokenClass = "dsr-token-class-name";
      else if (match[5]) tokenClass = "dsr-token-function";
      else if (match[6]) tokenClass = "dsr-token-number";
    } else {
      if (match[1]) tokenClass = "dsr-token-comment";
      else if (match[2]) tokenClass = "dsr-token-string";
      else if (match[3]) tokenClass = "dsr-token-keyword";
      else if (match[4]) tokenClass = "dsr-token-number";
      else if (match[5]) tokenClass = "dsr-token-class-name";
      else if (match[6]) tokenClass = "dsr-token-function";
      else if (match[7]) tokenClass = "dsr-token-punctuation";
      else if (match[8]) tokenClass = "dsr-token-operator";
    }
    nodes.push(
      <span key={key++} className={tokenClass}>
        {match[0]}
      </span>,
    );
    lastIndex = tokenRegex.lastIndex;
  }
  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }
  return nodes;
}
